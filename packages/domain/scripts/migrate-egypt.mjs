import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, stringify } from 'yaml';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const sourcePath = resolve(root, 'trips/egito.md');
const outputDir = resolve(process.env.EGYPT_MIGRATION_OUTPUT_DIR || resolve(root, 'data/trips/egito'));
const expectedSha = 'be5fe739b11bea43da5835f6c39e348c241745233cb6b91d747500f7eb2b4750';
const tripId = 'egypt-2027';
const ref = (scope, type, id) => ({ scope, type, id });
const shared = (type, id) => ref('shared', type, id);
const trip = (type, id) => ref('trip', type, id);
const recordId = (kind, key) => tripId + ':' + kind + ':' + key;
const slug = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const dateIso = (value) => {
  const match = typeof value === 'string' && value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  return match ? match[3] + '-' + match[2] + '-' + match[1] : undefined;
};
const place = (id, name, placeType, countryCode, parent, coordinates) => ({
  scope: 'shared', id, type: 'Place', name, place_type: placeType,
  ...(coordinates ? { coordinates } : {}),
  ...(countryCode ? { country_code: countryCode } : {}),
  ...(parent ? { parent } : {}),
});
const pointer = (parts) => '/' + parts.map((part) => String(part).replace(/~/g, '~0').replace(/\//g, '~1')).join('/');
const flatten = (value, parts = []) => {
  if (Array.isArray(value)) return value.flatMap((item, index) => flatten(item, [...parts, index]));
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([key, item]) => flatten(item, [...parts, key]));
  return [{ source_pointer: pointer(parts), source_value: value }];
};
const must = (value, name) => {
  if (value === undefined || value === null || value === '') throw new Error('Campo obrigatório ausente: ' + name);
  return value;
};
function convert(raw) {
  const sha = createHash('sha256').update(raw, 'utf8').digest('hex');
  if (sha !== expectedSha) throw new Error('SHA-256 inesperado para trips/egito.md: ' + sha);
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) throw new Error('Front matter YAML não encontrado.');
  const fm = parse(match[1], { uniqueKeys: true, prettyErrors: true });
  const body = raw.slice(match[0].length);
  const bases = must(fm.bases, 'bases');
  const days = must(fm.days, 'days');
  const transfers = must(fm.transfers, 'transfers');
  const gallery = must(fm.gallery, 'gallery');
  if (![bases, days, transfers, gallery].every(Array.isArray)) throw new Error('Estrutura do front matter incompatível.');
  const coordinatesFor = (name) => {
    const point = (Array.isArray(fm.map?.points) ? fm.map.points : []).find((item) => item.name === name);
    if (!point || !Number.isFinite(point.lat) || !Number.isFinite(point.lon)) return undefined;
    return { latitude: point.lat, longitude: point.lon };
  };

  const sharedRecords = [
    place('place:country:brazil', 'Brasil', 'country', 'BR'),
    place('place:country:egypt', 'Egito', 'country', 'EG'),
    place('place:city:recife', 'Recife', 'city', 'BR', shared('Place', 'place:country:brazil')),
    place('place:airport:rec', 'Aeroporto Internacional do Recife/Guararapes (REC)', 'airport', 'BR', shared('Place', 'place:city:recife')),
    place('place:city:cairo-giza', 'Cairo/Gizé', 'city', 'EG', shared('Place', 'place:country:egypt'), coordinatesFor('Cairo/Gizé')),
    place('place:city:aswan', 'Aswan', 'city', 'EG', shared('Place', 'place:country:egypt'), coordinatesFor('Aswan')),
    place('place:city:luxor', 'Luxor', 'city', 'EG', shared('Place', 'place:country:egypt'), coordinatesFor('Luxor')),
    place('place:attraction:pyramids-giza', 'Pirâmides de Gizé', 'attraction', 'EG', shared('Place', 'place:city:cairo-giza')),
    place('place:attraction:giza-plateau', 'Planalto de Gizé', 'attraction', 'EG', shared('Place', 'place:city:cairo-giza')),
    place('place:attraction:great-sphinx', 'Grande Esfinge de Gizé', 'attraction', 'EG', shared('Place', 'place:city:cairo-giza')),
    place('place:attraction:grand-egyptian-museum', 'Grande Museu Egípcio', 'attraction', 'EG', shared('Place', 'place:city:cairo-giza')),
    place('place:attraction:karnak-temple', 'Templo de Karnak', 'attraction', 'EG', shared('Place', 'place:city:luxor')),
    place('place:attraction:abu-simbel', 'Abu Simbel', 'attraction', 'EG', shared('Place', 'place:country:egypt'), coordinatesFor('Abu Simbel')),
    place('place:attraction:philae-temple', 'Templo de Philae', 'attraction', 'EG', shared('Place', 'place:city:aswan')),
  ];
  const cities = {
    'Cairo/Gizé': shared('Place', 'place:city:cairo-giza'),
    'Cairo': shared('Place', 'place:city:cairo-giza'),
    'Aswan': shared('Place', 'place:city:aswan'),
    'Luxor': shared('Place', 'place:city:luxor'),
    'Recife': shared('Place', 'place:city:recife'),
  };
  const records = [];
  const add = (record) => records.push({ scope: 'trip', ...record });
  const groupByName = new Map();
  for (const base of bases) {
    const placeRef = cities[base.name];
    if (!placeRef) throw new Error('Cidade-base sem Place explícito: ' + base.name);
    const transit = base.name === 'Cairo' && base.nights === 1;
    const groupId = recordId('visit-group', slug(base.name) + (transit ? '-connection' : ''));
    groupByName.set(base.name, trip('VisitGroup', groupId));
    add({
      id: groupId, type: 'VisitGroup', group_type: transit ? 'transit_connection' : 'base',
      title: base.name, places: [placeRef], overnight_count: base.nights, notes: base.role || '',
    });
  }

  const stages = [
    ['Cairo/Gizé', 'Aswan', 4, 'Voo doméstico previsto; operação e horários a confirmar.'],
    ['Aswan', 'Luxor', 3, 'Trem diurno direto ou transfer rodoviário; alternativas em avaliação, sem modalidade selecionada.'],
    ['Luxor', 'Cairo', 1, 'Voo doméstico previsto; pernoite logístico antes do retorno internacional.'],
  ];
  const circuitId = recordId('visit-group', 'aswan-luxor-circuit');
  stages.forEach((stage, index) => add({
    id: recordId('route-stage', String(index + 1).padStart(2, '0')), type: 'RouteStage',
    sequence: index + 1, from: cities[stage[0]], to: cities[stage[1]],
    ...(index === 1 ? { group: trip('VisitGroup', circuitId) } : {}),
    overnights: stage[2],
    notes: index === 1
      ? 'Preferência de planejamento: transfer privado rodoviário Aswan → Kom Ombo → Edfu → Luxor, com retirada na hospedagem, bagagem no veículo e desembarque na hospedagem em Luxor. Estimativa de 7–9 horas incluindo visitas; não programar atração com horário rígido na chegada. Sugestão, não contratação; confirmar cotação, guia, ingressos, permissões e horários.'
      : stage[3],
  }));
  add({
    id: circuitId, type: 'VisitGroup', group_type: 'itinerary_circuit',
    title: 'Aswan–Luxor via Kom Ombo e Edfu',
    places: [cities.Aswan, cities.Luxor],
    status_state: 'primary',
    duration_label: '7–9 h · com visitas',
    notes: 'Circuito itinerante rodoviário entre as hospedagens de Aswan e Luxor, com paradas para visitar os templos de Kom Ombo e Edfu. As duas localidades são paradas de visita, sem hospedagem ou pernoite.',
    stage_refs: [trip('RouteStage', recordId('route-stage', '02'))],
  });
  add({
    id: recordId('transport-leg', 'aswan-luxor'), type: 'TransportLeg', mode: 'transfer',
    from: cities.Aswan, to: cities.Luxor, certainty: 'suggestion',
    intermediate_stops: [
      { name: 'Kom Ombo', purpose: 'Visita ao templo duplo de Sobek e Haroeris; Museu do Crocodilo opcional.' },
      { name: 'Edfu', purpose: 'Visita ao Templo de Hórus.' },
    ],
    duration_with_stops_min_minutes: 420,
    duration_with_stops_max_minutes: 540,
    operational_alert: 'Confirmar a última entrada e o horário de visita de Edfu antes de definir a saída de Aswan.',
    notes: 'Transfer privado rodoviário preferido no planejamento, com retirada na hospedagem em Aswan e desembarque na hospedagem em Luxor. Não contratado; guia, ingressos, permissões, preço e condições finais dependem de cotação.',
  });

  const transferByDay = new Map([[7, transfers[0]], [11, transfers[1]], [14, transfers[2]]]);
  for (const day of days) {
    const n = Number(day.day);
    const key = String(n).padStart(2, '0');
    let itemRef;
    if (n === 7 || n === 14) {
      const transfer = transferByDay.get(n);
      const legId = recordId('transport-leg', n === 7 ? 'cairo-aswan' : 'luxor-cairo');
      add({
        id: legId, type: 'TransportLeg', mode: 'flight',
        from: n === 7 ? cities['Cairo/Gizé'] : cities.Luxor,
        to: n === 7 ? cities.Aswan : cities.Cairo,
        certainty: 'suggestion',
        notes: transfer.detail + ' Estado: ' + transfer.status_state + '. Não representa reserva ou horário confirmado.',
      });
      itemRef = trip('TransportLeg', legId);
    } else if (n === 9) {
      const excursionId = recordId('excursion', 'abu-simbel');
      add({
        id: excursionId, type: 'Excursion', title: day.title,
        departure_base: cities.Aswan,
        destinations: [shared('Place', 'place:attraction:abu-simbel')],
        transport_mode: 'bus', overnight_count: 0, certainty: 'estimate',
        exception_code: 'F04',
        exception_justification: 'Exceção F04 aprovada: excursão compartilhada desde Aswan, com retorno à mesma base e sem pernoite. A fonte informa cerca de 10 horas totais, sem decomposição confiável por sentido.',
      });
      itemRef = trip('Excursion', excursionId);
    } else {
      const activityId = recordId('activity', 'day-' + key);
      const kind = /excursão/i.test(day.kind || '') ? 'excursion'
        : /visita|museu|história|arqueológica/i.test(day.kind || '') ? 'attraction'
        : /transfer|deslocamento|mudança de base|retorno internacional|chegada/i.test(day.kind || '') ? 'transfer'
        : /flexível|recuperação/i.test(day.kind || '') ? 'free_time' : 'other';
      add({
        id: activityId, type: 'Activity', title: must(day.title, 'days.' + key + '.title'),
        activity_type: kind,
        certainty: 'suggestion',
        ...(day.transport ? { notes: 'Modalidade indicada: ' + day.transport.toLocaleLowerCase('pt-BR') + '.' } : {}),
      });
      itemRef = trip('Activity', activityId);
    }
    const dayKind = /excursão/i.test(day.kind || '') ? 'excursion'
      : /flexível|recuperação/i.test(day.kind || '') ? 'rest'
      : /deslocamento|mudança de base|retorno|chegada|trânsito/i.test((day.kind || '') + ' ' + (day.base || '')) ? 'transit' : 'base';
    add({
      id: recordId('day', key), type: 'DayPlan', day_number: n,
      ...(dateIso(day.date) ? { local_date: dateIso(day.date) } : {}),
      ...(cities[day.base] ? { base_ref: cities[day.base] } : {}),
      ...(cities[day.overnight] ? { overnight_place: cities[day.overnight] } : {}),
      kind: dayKind, title: day.title, summary: day.summary,
      entries: [{ sequence: 1, item_ref: itemRef }],
      ...(n === 10 ? { is_rest_day: true } : {}),
      ...(day.note ? { notes: day.note } : {}),
    });
  }

  for (const [index, item] of (fm.day_trip_summaries || []).entries()) {
    const placeId = item.destination === 'Abu Simbel' ? 'place:attraction:abu-simbel' : 'place:other:' + slug(item.destination);
    if (item.destination !== 'Abu Simbel') sharedRecords.push(place(placeId, item.destination, 'other', 'EG', shared('Place', 'place:country:egypt')));
    if (!cities[item.origin]) throw new Error('Origem de bate-volta sem Place: ' + item.origin);
    const excursionId = recordId('excursion', slug(item.destination));
    if (!records.some((record) => record.type === 'Excursion' && record.id === excursionId)) {
      add({
        id: excursionId, type: 'Excursion', title: item.title + ' desde ' + item.origin,
        departure_base: cities[item.origin], destinations: [shared('Place', placeId)],
        transport_mode: 'other', overnight_count: 0, certainty: 'suggestion',
      });
    }
    add({
      id: recordId('visit-group', 'day-trip-' + (index + 1)), type: 'VisitGroup', group_type: 'day_trip',
      title: item.title, places: [shared('Place', placeId)],
      status_state: item.status_state || 'suggestion', duration_label: item.period,
      notes: [item.summary, item.period].filter(Boolean).join(' · '),
      parent_group: groupByName.get(item.origin),
      excursion_refs: [trip('Excursion', excursionId)],
    });
  }

  const budget = (fm.facts || []).find((fact) => fact.key === 'budget');
  if (budget) {
    const match = String(budget.value).match(/R\$\s*([\d.]+)\s*[–-]\s*([\d.]+)/);
    if (!match) throw new Error('Faixa de orçamento não pôde ser interpretada sem ambiguidade.');
    add({
      id: recordId('budget-item', 'trip-total'), type: 'BudgetItem',
      label: 'Orçamento total estimado para duas pessoas (inclui contingência de 10%)',
      amount_min: Number(match[1].replace(/\./g, '')), amount_max: Number(match[2].replace(/\./g, '')),
      currency: 'BRL', cost_scope: 'per_group', certainty: 'estimate', category: 'trip_total',
    });
  }

  const media = [
    { ...fm, src: fm.cover_image, alt: fm.cover_alt, caption: fm.editorial_title, credit: fm.cover_credit, source: fm.cover_source, license: fm.cover_license, role: 'hero', key: 'cover' },
    ...gallery.map((item, index) => ({ ...item, role: 'gallery', key: 'gallery-' + (index + 1) })),
  ];
  const mediaRefs = [];
  const subjectByCaption = {
    'Pirâmides de Gizé': 'place:attraction:pyramids-giza',
    'Grande Museu Egípcio': 'place:attraction:grand-egyptian-museum',
    'Templo de Karnak': 'place:attraction:karnak-temple',
    'Abu Simbel · visita opcional': 'place:attraction:abu-simbel',
    'Templo de Philae': 'place:attraction:philae-temple',
  };
  media.forEach((item, index) => {
    if (!item.src) return;
    const assetId = recordId('media-asset', item.key);
    const usageId = recordId('media-usage', item.key);
    add({
      id: assetId, type: 'MediaAsset', uri: item.src, media_type: 'image',
      ...(item.credit ? { credit: item.credit } : {}),
      ...((item.license || (item.credit && item.credit.match(/CC BY(?:-SA)? [0-9.]+/)?.[0])) ? { license: item.license || item.credit.match(/CC BY(?:-SA)? [0-9.]+/)[0] } : {}),
      ...(item.source ? { source_uri: item.source } : {}),
      ...(item.alt ? { alt_default: item.alt } : {}),
    });
    const caption = item.caption || item.alt || '';
    const usage = {
      id: usageId, type: 'MediaUsage', asset: trip('MediaAsset', assetId),
      role: item.role, position: index, caption, ...(item.alt ? { alt: item.alt } : {}),
      visibility: 'public',
      ...(subjectByCaption[caption] ? { subject: shared('Place', subjectByCaption[caption]) } : {}),
    };
    add(usage);
    if (!usage.subject) mediaRefs.push(trip('MediaUsage', usageId));
  });

  const manifest = {
    schema_version: '0.1.0', trip_id: tripId, title: must(fm.title, 'title'),
    summary: 'Das pirâmides de Gizé aos templos do Alto Egito, esta viagem combina arqueologia, história, paisagens do Nilo e cultura núbia',
    subtitle: 'Entre as pirâmides e o Vale do Nilo',
    planning_status: 'research', site_visibility: 'public',
    origin: shared('Place', 'place:airport:rec'), destination: shared('Place', 'place:country:egypt'), return: shared('Place', 'place:airport:rec'),
    travel_window: { start: '2027-02-23', end: '2027-03-10', flexible: true },
    media_refs: mediaRefs,
  };
  const sharedEnvelope = { schema_version: '0.1.0', records: sharedRecords.map(({ scope, ...record }) => record) };
  const tripEnvelope = { schema_version: '0.1.0', trip_id: tripId, records: records.map(({ scope, ...record }) => record) };

  const targetRefsFor = (path) => {
    let match = path.match(/^\/bases\/(\d+)/);
    if (match) {
      const base = bases[Number(match[1])];
      const transit = base?.name === 'Cairo' && base?.nights === 1;
      return base ? [trip('VisitGroup', recordId('visit-group', slug(base.name) + (transit ? '-connection' : '')))] : [];
    }
    match = path.match(/^\/days\/(\d+)/);
    if (match) {
      const day = days[Number(match[1])];
      const number = Number(day?.day);
      const refs = [trip('DayPlan', recordId('day', String(number).padStart(2, '0')))];
      if (number === 7) refs.push(trip('TransportLeg', recordId('transport-leg', 'cairo-aswan')));
      else if (number === 14) refs.push(trip('TransportLeg', recordId('transport-leg', 'luxor-cairo')));
      else if (number === 9) refs.push(trip('Excursion', recordId('excursion', 'abu-simbel')));
      else refs.push(trip('Activity', recordId('activity', 'day-' + String(number).padStart(2, '0'))));
      return refs;
    }
    match = path.match(/^\/day_trip_summaries\/(\d+)/);
    if (match) return [trip('VisitGroup', recordId('visit-group', 'day-trip-' + (Number(match[1]) + 1)))];
    match = path.match(/^\/gallery\/(\d+)/);
    if (match) {
      const key = 'gallery-' + (Number(match[1]) + 1);
      return [trip('MediaAsset', recordId('media-asset', key)), trip('MediaUsage', recordId('media-usage', key))];
    }
    if (/^\/cover_/.test(path) || path === '/cover_image') {
      return [trip('MediaAsset', recordId('media-asset', 'cover')), trip('MediaUsage', recordId('media-usage', 'cover'))];
    }
    const budgetIndex = (fm.facts || []).findIndex((fact) => fact.key === 'budget');
    if (budgetIndex >= 0 && path.startsWith('/facts/' + budgetIndex + '/')) return [trip('BudgetItem', recordId('budget-item', 'trip-total'))];
    if (/^\/transport_summary\/legs\/0/.test(path)) return [trip('TransportLeg', recordId('transport-leg', 'cairo-aswan'))];
    if (/^\/transport_summary\/legs\/2/.test(path)) return [trip('TransportLeg', recordId('transport-leg', 'luxor-cairo'))];
    if (path === '/countries/0') return [shared('Place', 'place:country:egypt')];
    return [];
  };
  const frontmatterUnits = flatten(fm).map((unit) => {
    const target_refs = targetRefsFor(unit.source_pointer);
    return {
      ...unit, source_kind: 'frontmatter', target_refs,
      classification: /^(\/days|\/bases|\/transfers)/.test(unit.source_pointer) ? 'structured-data'
        : /gallery|cover_/.test(unit.source_pointer) ? 'media-reference'
        : /international_flights|visa_status/.test(unit.source_pointer) ? 'evidence-or-editorial'
        : /facts|editorial_|budget_note|status_label/.test(unit.source_pointer) ? 'editorial-metadata'
        : 'structured-data',
      review_state: target_refs.length ? 'mapped' : 'preserved-or-pending',
    };
  });
  const markers = [...body.matchAll(/<!--\s*(PUBLIC|INTERNAL):(START|END)\s*-->/g)];
  const stack = [];
  for (const marker of markers) {
    if (marker[2] === 'START') {
      if (stack.length) throw new Error('Marcadores PUBLIC/INTERNAL aninhados não são suportados.');
      stack.push(marker[1]);
    } else if (stack.pop() !== marker[1]) throw new Error('Marcadores PUBLIC/INTERNAL incompatíveis.');
  }
  if (stack.length) throw new Error('Marcador PUBLIC/INTERNAL sem fechamento.');
  const refs = [...body.matchAll(/(?:href|src)\s*=\s*["']([^"']+)["']|!\[[^\]]*\]\(([^)]+)\)|\[[^\]]+\]\((https?:\/\/[^)]+)\)/g)]
    .map((m) => ({ uri: m[1] || m[2] || m[3], source_line: body.slice(0, m.index).split('\n').length }));
  const report = {
    report_version: '1.0.0', trip_id: tripId, source_file: 'trips/egito.md',
    source_sha256: sha, source_preserved: true,
    summary: {
      frontmatter_units: frontmatterUnits.length, editorial_body_bytes: Buffer.byteLength(body, 'utf8'),
      publication_markers: markers.length, links_and_media_references: refs.length,
      shared_records: sharedRecords.length, trip_records: records.length,
      records_by_type: Object.fromEntries([...new Set(records.map((r) => r.type))].sort().map((type) => [type, records.filter((r) => r.type === type).length])),
    },
    frontmatter_units: frontmatterUnits,
    editorial_body: {
      output_file: 'editorial-source.md', classification: 'editorial-source-preserved',
      preservation: 'Corpo original preservado integralmente, sem reescrita; HTML/Liquid permanece apenas como fonte editorial legada, não como template da apresentação futura.',
      publication_markers: markers.map((m) => ({ marker: m[0], source_line: body.slice(0, m.index).split('\n').length })),
      references: refs,
    },
    explicit_non_mappings: [
      'Opções de voos internacionais permanecem alternativas de pesquisa; nenhum TransportLeg internacional foi selecionado.',
      'Aswan–Luxor permanece alternativa entre trem e transporte rodoviário; nenhuma modalidade foi inferida.',
      'A faixa total do orçamento é preservada como estimativa por grupo; não há rateio por pessoa nem detalhamento de categorias.',
      'A duração total de Abu Simbel não foi dividida em horas por sentido.',
      'Coordenadas e metadados do mapa permanecem na origem rastreada; não foram atribuídos a centroides urbanos.',
    ],
    field_provenance: frontmatterUnits.filter((u) => u.target_refs.length > 0).map((u) => ({
      source_pointer: u.source_pointer, target_refs: u.target_refs,
      transform_rule: 'egypt-frontmatter-explicit-map-v1',
    })),
    pending: frontmatterUnits.filter((u) => u.classification === 'evidence-or-editorial').map((u) => u.source_pointer),
  };
  return {
    manifestYaml: stringify(manifest), sharedYaml: stringify(sharedEnvelope), tripYaml: stringify(tripEnvelope),
    editorialMarkdown: body, traceabilityJson: JSON.stringify(report, null, 2) + '\n', sourceSha: sha,
  };
}

const raw = await readFile(sourcePath, 'utf8');
const artifacts = convert(raw);
if (process.argv.includes('--check')) {
  process.stdout.write(JSON.stringify(artifacts));
} else {
  await mkdir(outputDir, { recursive: true });
  await Promise.all([
    writeFile(resolve(outputDir, 'manifest.yaml'), artifacts.manifestYaml, 'utf8'),
    writeFile(resolve(outputDir, 'shared.yaml'), artifacts.sharedYaml, 'utf8'),
    writeFile(resolve(outputDir, 'trip.yaml'), artifacts.tripYaml, 'utf8'),
    writeFile(resolve(outputDir, 'editorial-source.md'), artifacts.editorialMarkdown, 'utf8'),
    writeFile(resolve(outputDir, 'traceability.json'), artifacts.traceabilityJson, 'utf8'),
  ]);
  process.stdout.write('Migração Egito gerada em ' + outputDir + '\nSHA-256: ' + artifacts.sourceSha + '\n');
}
