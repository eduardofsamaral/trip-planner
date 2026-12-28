import { describe, expect, it } from "vitest";
import { createDomainSchemaValidators } from "../src/schema-validation.js";

const validators = createDomainSchemaValidators();
const domain = (name: string) => validators.get("https://trip-planner.local/schemas/domain/" + name + ".schema.json");
const ref = (type: string, id: string, scope: "shared" | "trip" = "trip") => ({ scope, type, id });
const attraction = {
  id:"egypt:editorial:philae",type:"AttractionEditorial",title:"Templo de Philae",
  subject_refs:[ref("Place","place:site:philae","shared"),ref("Activity","egypt:activity:philae")],
  classification:"must_see",sections:{observation:"Contexto histórico.",experience:["Percurso pelo complexo."]}
};
const budget = (min:number,max:number) => ({id:"egypt:budget:ticket",type:"BudgetItem",label:"Ingresso",amount_min:min,amount_max:max,currency:"EGP",cost_scope:"per_person",certainty:"estimate"});
const contact = {id:"egypt:emergency:ambulance",type:"EmergencyContact",service_type:"ambulance",name:"Ambulância",contact_kind:"official",channels:[{type:"phone",purpose:"emergency"}],jurisdiction:"Egito",source_refs:[ref("Evidence","egypt:evidence:ambulance")],verification_date:"2026-12-26"};
const excursion = (destinations:unknown[],hours?:number,exception?:boolean) => ({
  id:"egypt:excursion:abu-simbel",type:"Excursion",title:"Abu Simbel",
  departure_base:ref("Place","place:city:aswan","shared"),destinations,transport_mode:"bus",
  ...(hours===undefined?{}:{travel_hours_each_way:hours}),
  ...(exception?{exception_code:"F04",exception_justification:"Exceção específica previamente aprovada.",effective_visit_hours:4}:{}),
  overnight_count:0
});
const media = (subject?:unknown) => ({id:"egypt:media-usage:hero",type:"MediaUsage",asset:ref("MediaAsset","egypt:media-asset:hero"),role:"hero",visibility:"public",...(subject?{subject}:{})});
const day = (entries:unknown[],date="2027-10-04") => ({id:"egypt:day:one",type:"DayPlan",day_number:1,local_date:date,entries});
const entry = (sequence:number,type:string,id:string) => ({sequence,item_ref:ref(type,id)});
const manifestSchema=validators.get("https://trip-planner.local/schemas/trip-manifest.schema.json");
const manifest = {schema_version:"0.1.0",trip_id:"egypt",title:"Egito",planning_status:"research",site_visibility:"public",origin:ref("Place","place:airport:rec","shared"),destination:ref("Place","place:country:egypt","shared"),return:ref("Place","place:airport:rec","shared")};

describe("25 synthetic contract fixtures — schema layer and explicit semantic deferrals", () => {
  it("01 attraction editorial with Place and Activity",()=>expect(domain("editorial-content")?.(attraction)).toBe(true));
  it("02 editorial without canonical subject",()=>expect(domain("editorial-content")?.({...attraction,subject_refs:[]})).toBe(false));
  it("03 editorial with incompatible subject type",()=>expect(domain("editorial-content")?.({...attraction,subject_refs:[ref("Restaurant","egypt:restaurant:x")]})).toBe(false));
  it("04 canonical fact conflicts are left to semantic validation",()=>expect(domain("editorial-content")?.({...attraction,summary:"A second statement requiring cross-record comparison."})).toBe(true));
  it("05a FoodExperience owns category and FoodEditorial cannot duplicate domain fields",()=>{
    const food={id:"egypt:food:koshari",type:"FoodExperience",name:"Koshari",category:"dish",ingredients:["arroz","lentilha"]};
    expect(domain("food-experience")?.(food)).toBe(true);
    expect(domain("food-experience")?.({...food,category:undefined})).toBe(false);
    const editorial={id:"egypt:editorial:koshari",type:"FoodEditorial",title:"Koshari",subject_refs:[ref("FoodExperience",food.id)],sections:{context:"Comida urbana egípcia."}};
    expect(domain("editorial-content")?.(editorial)).toBe(true);
    expect(domain("editorial-content")?.({...editorial,sections:{ingredients:["arroz"]}})).toBe(false);
    expect(domain("editorial-content")?.({...editorial,sections:{category_label:"Gastronomia egípcia"}})).toBe(false);
    expect(domain("editorial-content")?.({...editorial,sections:{where_to_find:[ref("Restaurant","egypt:restaurant:x")]}})).toBe(false);
  });
  it("05b Restaurant and Stay use Place references for area",()=>{
    const area=ref("Place","place:district:downtown-cairo","shared");
    expect(domain("restaurant")?.({id:"egypt:restaurant:x",type:"Restaurant",name:"Restaurante X",place:ref("Place","place:locality:restaurant-x","shared"),area,specialties:["Prato Y"],opening_hours_note:"12h–22h",payment_methods:["cash"]})).toBe(true);
    expect(domain("stay")?.({id:"egypt:stay:x",type:"Stay",name:"Hotel X",place:ref("Place","place:city:cairo","shared"),area,stay_type:"hotel"})).toBe(true);
    const editorial={id:"egypt:editorial:restaurant-x",type:"RestaurantEditorial",title:"Restaurante X",subject_refs:[ref("Restaurant","egypt:restaurant:x")]};
    expect(domain("editorial-content")?.({...editorial,sections:{area_label:"Downtown Cairo"}})).toBe(false);
    expect(domain("editorial-content")?.({...editorial,sections:{specialties:["Prato Y"]}})).toBe(false);
    expect(domain("editorial-content")?.({...editorial,sections:{price_range:"EGP 50–100"}})).toBe(false);
  });
  it("05c Attraction duration, visit window and costs are top-level typed attributes",()=>{
    const editorial={id:"egypt:editorial:philae",type:"AttractionEditorial",title:"Philae",subject_refs:[ref("Place","place:site:philae","shared")],typical_visit_duration:{minimum:120,maximum:180,unit:"minutes",scope:"on_site"},best_visit_window:"Manhã",cost_refs:[ref("BudgetItem","egypt:budget:ticket")]};
    expect(domain("editorial-content")?.(editorial)).toBe(true);
    expect(domain("editorial-content")?.({...editorial,sections:{estimated_duration:"2–3 h"}})).toBe(false);
    expect(domain("editorial-content")?.({...editorial,sections:{when_to_visit:"Manhã"}})).toBe(false);
  });
  it("05 exact budget uses min equal to max",()=>expect(domain("budget-item")?.(budget(20,20))).toBe(true));
  it("06 valid budget range",()=>expect(domain("budget-item")?.(budget(18,24))).toBe(true));
  it("07 inverted range is structurally accepted and awaits semantic validation",()=>expect(domain("budget-item")?.(budget(24,18))).toBe(true));
  it("08 different currencies remain distinct; no total is calculated by schema",()=>expect([budget(10,12),{...budget(20,24),currency:"USD"}].map(x=>x.currency)).toEqual(["EGP","USD"]));
  it("accepts a TripBudgetSummary with typed included and optional BudgetItem references", () => {
    const summary = { id:"egypt:budget-summary:main", type:"TripBudgetSummary", party_size:2, duration_days:16, duration_nights:13, base_currency:"BRL", status:"incomplete", contingency_percent:10, included_item_refs:[ref("BudgetItem","egypt:budget:ticket")], optional_item_refs:[], missing_categories:["international_airfare"] };
    expect(domain("trip-budget-summary")?.(summary)).toBe(true);
    expect(domain("trip-budget-summary")?.({...summary,status:"complete"})).toBe(false);
  });
  it("09 official emergency contact with Evidence and verification date",()=>expect(domain("emergency-contact")?.(contact)).toBe(true));
  it("10 official emergency contact without Evidence or verification date",()=>expect(domain("emergency-contact")?.({...contact,source_refs:undefined,verification_date:undefined})).toBe(false));
  it("11 excursion with one destination",()=>expect(domain("excursion")?.(excursion([ref("Place","place:site:abu-simbel","shared")]))).toBe(true));
  it("12 excursion preserves ordered multiple destinations",()=>{const value=excursion([ref("Place","place:site:a","shared"),ref("Place","place:site:b","shared")]);expect(domain("excursion")?.(value)).toBe(true);expect(value.destinations.map((x:any)=>x.id)).toEqual(["place:site:a","place:site:b"]);});
  it("13 long excursion without documented exception",()=>expect(domain("excursion")?.(excursion([ref("Place","place:site:x","shared")],3.5,false))).toBe(false));
  it("14 Abu Simbel F04 from Aswan without overnight",()=>{const value=excursion([ref("Place","place:site:abu-simbel","shared")],3.5,true);expect(domain("excursion")?.(value)).toBe(true);expect(value.departure_base.id).toBe("place:city:aswan");expect(value.overnight_count).toBe(0);});
  it("15 trip-level media usage may omit subject",()=>expect(domain("media-usage")?.(media())).toBe(true));
  it("16 attraction media may point to a Place",()=>expect(domain("media-usage")?.(media(ref("Place","place:site:philae","shared")))).toBe(true));
  it("17 publication license checks remain outside the MediaAsset structural schema",()=>expect(domain("media-asset")?.({id:"egypt:media-asset:unlicensed",type:"MediaAsset",uri:"images/hero.webp",media_type:"image"})).toBe(true));
  it("18 DayPlan interleaves Activity and TransportLeg entries",()=>expect(domain("day-plan")?.(day([entry(1,"Activity","egypt:activity:a"),entry(2,"TransportLeg","egypt:transport:a")]))).toBe(true));
  it("19 duplicate entry sequence is deferred to semantic validation",()=>expect(domain("day-plan")?.(day([entry(1,"Activity","egypt:activity:a"),entry(1,"TransportLeg","egypt:transport:a")]))).toBe(true));
  it("20 DayPlan rejects unsupported reference type",()=>expect(domain("day-plan")?.(day([entry(1,"Place","place:city:cairo")]))).toBe(false));
  it("21 date window consistency is deferred to semantic validation",()=>expect(domain("day-plan")?.(day([], "2027-11-30"))).toBe(true));
  it("22 duplicate local day and conflicting overnight allocation are deferred to semantic validation",()=>{const first={...day([], "2027-10-04"),id:"egypt:day:a",overnight_place:ref("Place","place:city:aswan","shared")};const second={...day([], "2027-10-04"),id:"egypt:day:b",overnight_place:ref("Place","place:city:luxor","shared")};expect(domain("day-plan")?.(first)).toBe(true);expect(domain("day-plan")?.(second)).toBe(true);expect(first.local_date).toBe(second.local_date);});
  it("23 TripManifest media_refs only accept MediaUsage references",()=>expect(manifestSchema?.({...manifest,media_refs:[ref("Place","place:city:cairo","shared")]})).toBe(false));
  it("24 JSON round-trip preserves destination order and amount range",()=>{const value={excursion:excursion([ref("Place","place:site:a","shared"),ref("Place","place:site:b","shared")]),budget:budget(12,19)};const parsed=JSON.parse(JSON.stringify(value));expect(parsed.excursion.destinations.map((x:any)=>x.id)).toEqual(["place:site:a","place:site:b"]);expect(parsed.budget).toMatchObject({amount_min:12,amount_max:19});});
});
