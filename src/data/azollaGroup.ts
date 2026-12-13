// Coverage % readings and actions for the group azolla experiment (Jul 20 to Aug 28, 2026),
// one series per participant container, from the farm's MCP server and database, retrieved
// 2026-12-12. Values are vision-LLM / by-eye estimates from photos. Participants are not
// named, and observation text is not published. Times are Asia/Manila, 2026, as MM-DDTHH:mm.
export interface GroupReading {
  at: string;
  value: number;
  photos: string[]; // photo file paths under PHOTO_BASE
}
export interface GroupAction {
  at: string;
  title: string;
}
export interface GroupSeries {
  label: string;
  readings: GroupReading[];
  actions: GroupAction[];
}

export const PHOTO_BASE = "https://cwf-dev-assets.s3.us-west-2.amazonaws.com/";

export const azollaGroup: GroupSeries[] = [
  {
    label: "Facilitator",
    readings: [
      { at: "07-21T00:00", value: 50, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/r91xpuv-1000034910.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/yv2dams-1000034908.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/v42a749-1000034909.jpg"] },
      { at: "07-21T14:24", value: 40, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/v42a749-1000034909.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/yv2dams-1000034908.jpg"] },
      { at: "07-21T15:10", value: 50, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/r91xpuv-1000034910.jpg"] },
      { at: "07-23T00:00", value: 60, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/9mr4omc-1000034995.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/m3p0brj-1000034996.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/l1epsak-1000034997.jpg"] },
      { at: "07-23T22:42", value: 60, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/9mr4omc-1000034995.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/m3p0brj-1000034996.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/l1epsak-1000034997.jpg"] },
      { at: "07-26T11:45", value: 85, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/8nm28zk-1000035123.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/mzcsh84-1000035124.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/yzo2os9-1000035129.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/v18febt-1000035130.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/zhbgrhz-1000035128.jpg"] },
      { at: "07-29T07:27", value: 95, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/c4e7jl8-1000035267.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/u4dpp9x-1000035268.jpg"] },
      { at: "08-02T13:26", value: 95, photos: ["/azolla-group/0anf4a3-17856481647098407429128658962002.jpg", "/azolla-group/tkrio8q-17856482226307823930555601285080.jpg", "/azolla-group/cjr791r-17856482409286470650155825221512.jpg"] },
      { at: "08-04T16:45", value: 99, photos: ["/azolla-group/dgjvb77-17858329110495536768465996130369.jpg", "/azolla-group/lbzlmb8-17858329763991436078269962697265.jpg", "/azolla-group/gqyyq9f-17858330461618544254137065532393.jpg", "/azolla-group/3hssvnz-17858330581046401755232732570901.jpg"] },
      { at: "08-09T16:24", value: 95, photos: ["/azolla-group/d371tnc-17862638546967113095300046487644.jpg", "/azolla-group/pmwqe6p-17862638655244632201268509763114.jpg", "/azolla-group/htkfsgc-17862638937775044536662537585325.jpg", "/azolla-group/7bf6kn0-17862641312635867006381771154486.jpg"] },
      { at: "08-14T09:13", value: 95, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/df3souu-1000035864.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/1ymp38l-1000035863.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/l22r22e-1000035862.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/r50wex6-1000035861.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/nnsooyh-1000035860.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/l0ktwsc-1000035859.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/zlnhs0e-1000035858.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/1el3f3c-1000035857.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/ndyy73h-1000035856.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/t63btpx-1000035855.jpg"] },
      { at: "08-15T17:57", value: 95, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/icl03d8-1000035916.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/dire9in-1000035915.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/shjnwgu-1000035914.jpg"] },
      { at: "08-17T19:13", value: 95, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/tv7bsd3-1000036032.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/jxqoj8r-1000036034.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/zcflh8y-1000036035.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/mr3va40-1000036036.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/oyf615s-1000036037.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/eavtb7u-1000036038.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/x5xb8s1-1000036039.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/lu2gu2g-1000036040.jpg"] },
      { at: "08-19T19:05", value: 95, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/58stqb9-1000036133.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/jjaw2sc-1000036136.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/lrcrajj-1000036137.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/85j039c-1000036138.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/ii40p75-1000036134.jpg"] },
      { at: "08-21T11:31", value: 95, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/a9x3p4p-1000036209.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/6zmd8vg-1000036210.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/8y7wzph-1000036212.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/zvjiq5p-1000036211.jpg"] },
      { at: "08-25T08:09", value: 99, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/ugf0m3b-1000036340.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/rbn2rvm-1000036341.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/izaw4ho-1000036342.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/1j3n096-17876167499687765064893127477402.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/4l016dw-17876169002261220048456098034140.jpg"] },
      { at: "08-28T11:22", value: 95, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/0gv4ah9-1000036464.jpg", "organizations/00000000-0000-0000-0000-000000000001/images/121rxxy-1000036463.jpg"] },
    ],
    actions: [
      { at: "07-21T00:00", title: "Added vermicompost to bins" },
      { at: "07-26T11:45", title: "Measured phosphorus levels using test kit" },
      { at: "07-26T11:45", title: "Measured water temperature with probe thermometer" },
      { at: "07-26T11:45", title: "Measured surface temperature with IR gun" },
      { at: "07-26T11:45", title: "Left bamboo structure for frog access" },
      { at: "08-09T16:24", title: "Ongoing selective duckweed removal" },
      { at: "08-14T09:13", title: "Added composted chicken manure to container" },
      { at: "08-14T09:13", title: "Measured phosphate levels in both containers" },
      { at: "08-17T19:13", title: "Phosphate measurement" },
      { at: "08-17T19:13", title: "Net positioning adjustment" },
      { at: "08-17T19:13", title: "Chicken manure application to other containers" },
      { at: "08-17T19:13", title: "Screen installation for animal water access" },
      { at: "08-19T19:05", title: "Ash preparation and phosphorus testing" },
      { at: "08-19T19:05", title: "Alkalinity testing" },
      { at: "08-19T19:05", title: "Consultation with AI about ash phosphorus content" },
      { at: "08-19T19:05", title: "Test phosphorous level of bamboo leaf ash" },
      { at: "08-19T19:05", title: "Test alkalinity of bamboo leave ash" },
    ],
  },
  {
    label: "Participant 1",
    readings: [
      { at: "07-20T10:33", value: 95, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/gyicgmo-1000129909.jpg"] },
      { at: "07-21T16:59", value: 40, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/b2hkn04-1000129963.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/tmefrgk-1000129964.jpg"] },
      { at: "07-22T07:07", value: 95, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/fxxcjgl-1000129979.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/75t7j9i-1000129983.jpg"] },
      { at: "07-23T16:54", value: 70, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/4rb4efs-1000130023.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/rofy2pz-1000130026.jpg"] },
      { at: "07-24T09:50", value: 60, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/djlzdtx-1000130050.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/niip36d-1000130048.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/bdvzf1h-1000130048.jpg"] },
      { at: "07-25T09:33", value: 60, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/ueotsyy-1000130108.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/1cbzlma-1000130106.jpg"] },
      { at: "07-26T06:54", value: 70, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/clrpf9i-1000130117.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/imc6vuj-1000130119.jpg"] },
      { at: "07-27T07:39", value: 25, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/v9qrki7-1000130162.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/4x342r0-1000130164.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/rjuhgka-1000130161.jpg"] },
      { at: "07-28T06:57", value: 15, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/zcujrwy-1000130188.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/0z8yvij-1000130189.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/vk5yqjs-1000130184.jpg"] },
      { at: "07-29T15:16", value: 15, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/6tg2wwf-1000130231.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/ristqak-1000130230.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/43l9xa9-1000130232.jpg"] },
      { at: "07-30T19:34", value: 15, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/gi5cudc-1000130289.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/j99yldv-1000130290.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/kudoqfx-1000130292.jpg"] },
      { at: "07-31T07:12", value: 25, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/h8ozh2m-1000130371.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/vcttyyk-1000130370.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/aj4bosb-1000130369.jpg"] },
      { at: "08-01T08:20", value: 15, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/4rq9v7w-1000130393.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/bqjwfpx-1000130394.jpg"] },
      { at: "08-02T10:17", value: 25, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/r3c7ujg-1000130415.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/z25qbu2-1000130414.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/x71rkrm-1000130411.jpg"] },
      { at: "08-03T07:15", value: 25, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/12epc92-1000130460.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/4hlay4m-1000130461.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/4bxhbz1-1000130462.jpg"] },
      { at: "08-04T10:32", value: 40, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/gvauhp6-1000130472.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/ltab0lv-1000130473.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/jwf0he9-1000130474.jpg"] },
      { at: "08-05T06:30", value: 40, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/jnmbbgb-1000130493.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/qwt87hi-1000130496.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/4lvdtez-1000130497.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/6g577bo-1000130498.jpg"] },
      { at: "08-06T19:17", value: 40, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/qos7swa-1000130493.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/e1v7msm-1000130474.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/mlk1p4p-1000130473.jpg"] },
      { at: "08-07T07:09", value: 60, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/4wdfofz-1000130696.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/yrmgmct-1000130698.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/g8f6pel-1000130699.jpg"] },
      { at: "08-08T09:33", value: 60, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/hh0bjnq-1000130709.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/vkz0l98-1000130707.jpg"] },
      { at: "08-09T10:13", value: 70, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/tzkv9hm-1000130718.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/u9sx5v3-1000130716.jpg"] },
      { at: "08-10T21:24", value: 70, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/ux4lbgd-1000130800.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/ebbnqv0-1000130797.jpg"] },
      { at: "08-11T21:55", value: 75, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/v5kxk6l-1000130828.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/2a59z3a-1000130827.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/p0an31w-1000130826.jpg"] },
      { at: "08-12T20:31", value: 70, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/56xfqfz-1000130828.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/0nt5225-1000130800.jpg"] },
      { at: "08-13T12:09", value: 85, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/8qqzn2d-1000130858.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/zq5xgz0-1000130861.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/r3szqfy-1000130859.jpg"] },
      { at: "08-15T00:37", value: 85, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/bjv1o8w-1000130924.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/aym172u-1000130925.jpg"] },
      { at: "08-15T00:40", value: 85, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/n9c8wr4-1000130925.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/yu5v2ih-1000130924.jpg"] },
      { at: "08-15T14:43", value: 85, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/ao361tv-1000130970.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/tmjrgr0-1000130968.jpg"] },
      { at: "08-16T15:23", value: 85, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/bibarx9-1000131000.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/rwxz8ld-1000131001.jpg"] },
      { at: "08-18T08:30", value: 85, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/i49ziky-1000131069.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/lmentdi-1000131070.jpg"] },
      { at: "08-19T20:48", value: 95, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/sc4ehir-1000131120.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/rer1ndm-1000131121.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/a08f821-1000131119.jpg"] },
      { at: "08-20T21:31", value: 95, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/6029q77-1000131120.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/oz0qyzm-1000131070.jpg"] },
      { at: "08-21T22:12", value: 95, photos: ["organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/dyld5oi-1000131194.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/44sqeh4-1000131193.jpg", "organizations/772cb749-4fe7-4c06-b37c-55fa59fda661/images/6sltemf-1000131195.jpg"] },
    ],
    actions: [
      { at: "07-21T16:59", title: "Transferred duckweed and azolla to coconut shell container" },
      { at: "07-21T16:59", title: "Added compost as temporary fertilizer" },
      { at: "07-21T16:59", title: "Positioned container under tree to avoid direct sunlight" },
      { at: "07-26T06:54", title: "Added compost and chicken manure/dung to azolla and duckweed" },
      { at: "07-28T06:57", title: "Transferred azolla and duckweed causing scattering" },
      { at: "08-09T10:13", title: "Applied cow manure with mix of compost" },
      { at: "08-21T15:06", title: "Shared tool with Azolla Kapwa" },
    ],
  },
  {
    label: "Participant 2",
    readings: [
      { at: "07-20T11:24", value: 70, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/gx62oyq-1000142558.jpg"] },
      { at: "07-21T09:28", value: 75, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/yg7j13l-20170125_082844.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/lcqqv7s-20170125_082752.jpg"] },
      { at: "07-22T09:17", value: 90, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/uvmc1ar-20170126_063316.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/9kfjfw7-20170126_063307.jpg"] },
      { at: "07-23T07:20", value: 90, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/ied2aru-20170127_062638.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/rpz3hoj-20170127_062607.jpg"] },
      { at: "07-24T16:55", value: 85, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/m6fziu5-20170128_160008-1.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/gkv4635-20170128_160047.jpg"] },
      { at: "07-25T19:34", value: 90, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/4t6nyek-20170129_152512.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/tr03ry9-20170129_152524.jpg"] },
      { at: "07-26T15:00", value: 95, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/gzetxg2-20170130_053937.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/syirkgq-20170130_053945.jpg"] },
      { at: "07-27T17:56", value: 95, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/smx8sfj-20170131_153637.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/vya3o9s-20170131_153622.jpg"] },
      { at: "07-28T19:01", value: 85, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/zayj6p4-20170131_153637.jpg"] },
      { at: "07-29T17:20", value: 90, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/dy9zgwo-20170202_153744.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/c4dlafh-20170202_153845.jpg"] },
      { at: "07-30T18:47", value: 90, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/83i80ls-20170203_174920.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/ezgvh7g-20170203_174930.jpg"] },
      { at: "07-31T17:51", value: 95, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/fbmast0-20170204_165710.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/81s073o-20170204_165652.jpg"] },
      { at: "08-01T20:34", value: 90, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/k4gnbe3-20170205_193859.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/ezcpj6u-20170205_193855.jpg"] },
      { at: "08-02T05:50", value: 95, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/vtam93e-20170206_045445.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/zh33sv1-20170206_045452.jpg"] },
      { at: "08-03T22:14", value: 75, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/dfpcshw-20170207_173730.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/ehfxx11-20170207_173718.jpg"] },
      { at: "08-04T08:44", value: 85, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/hdw1oo0-20170208_074937.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/q5nmmr6-20170208_074924.jpg"] },
      { at: "08-05T08:38", value: 85, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/0kzqqnp-20170209_073604.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/0iq1t5d-20170209_073557.jpg"] },
      { at: "08-06T17:48", value: 85, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/efxh4j5-20170210_154316.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/zcj0g4j-20170210_154308.jpg"] },
      { at: "08-07T11:11", value: 85, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/465mocz-20170211_075621.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/2ayxxv1-20170211_075614.jpg"] },
      { at: "08-08T09:48", value: 85, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/3whnvdb-20170212_085526.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/byjo4pr-20170212_085534.jpg"] },
      { at: "08-09T12:34", value: 85, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/yv8wqtu-20170213_112213.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/1onwwp0-20170213_112226.jpg"] },
      { at: "08-10T17:57", value: 75, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/jhes17o-20170214_165140.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/53c6z5i-20170214_165145.jpg"] },
      { at: "08-11T20:24", value: 75, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/hzyuwhy-20170215_171146.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/c116i4d-20170215_171155.jpg"] },
      { at: "08-12T18:39", value: 85, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/wmh47qx-20170216_174038.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/swgs3tn-20170216_174047.jpg"] },
      { at: "08-13T19:01", value: 85, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/0mddc5q-20170101_154952.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/r6swai9-20170101_154947.jpg"] },
      { at: "08-14T18:29", value: 85, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/1j8u5at-20170102_170837.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/faw3m5r-20170102_170826.jpg"] },
      { at: "08-15T19:55", value: 75, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/g8e41b2-IMG_20260815_194557.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/wghyrf1-IMG_20260815_194604.jpg"] },
      { at: "08-16T21:20", value: 75, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/wbqzekn-Screenshot_20260816_212230_Gallery.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/9gbbw2i-Screenshot_20260816_212224_Gallery.jpg"] },
      { at: "08-17T18:20", value: 85, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/r1vi3qf-20170105_170058.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/topwq3s-20170105_170105.jpg"] },
      { at: "08-18T18:28", value: 85, photos: ["organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/zoc3yqe-20170106_170643.jpg", "organizations/312968f9-8da4-4bc9-9681-8ef6d09e8b53/images/9rdb6io-20170106_170640.jpg"] },
    ],
    actions: [
    ],
  },
  {
    label: "Participant 3",
    readings: [
      { at: "07-20T14:00", value: 60, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/uts4pex-1000037110.jpg"] },
      { at: "07-21T15:48", value: 15, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/psl3ryn-1000037197.jpg"] },
      { at: "07-22T21:09", value: 25, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/2d5hqca-1000037280.jpg"] },
      { at: "07-23T20:42", value: 40, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/bfvxzm1-1000037320.jpg"] },
      { at: "07-24T11:18", value: 30, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/rmhn9eu-1000037364.jpg"] },
      { at: "07-26T00:00", value: 25, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/bdt8qgp-1000037836.jpg"] },
      { at: "07-26T18:12", value: 15, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/bw9llcd-1000037951.jpg"] },
      { at: "07-27T21:05", value: 15, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/mequy2h-1000038066.jpg"] },
      { at: "07-28T14:16", value: 25, photos: [] },
      { at: "07-29T21:56", value: 15, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/fazo2vx-1000038277.png"] },
      { at: "07-30T17:11", value: 15, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/wn616mv-1000038326.jpg"] },
      { at: "07-31T10:52", value: 15, photos: [] },
      { at: "08-02T07:12", value: 15, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/n99e73w-1000038863.jpg"] },
      { at: "08-04T10:11", value: 5, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/hso7svu-3600.jpg"] },
      { at: "08-04T10:14", value: 5, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/a7epxh6-3600.jpg"] },
      { at: "08-05T10:00", value: 15, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/ettz1iy-3746.jpg"] },
      { at: "08-05T23:33", value: 15, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/6mdzkv1-3746.jpg"] },
      { at: "08-07T10:19", value: 15, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/l3t9y8z-3965.jpg"] },
      { at: "08-07T10:22", value: 15, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/jjwusyh-3965.jpg", "organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/0z9qksp-3977.jpg"] },
      { at: "08-09T20:55", value: 15, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/3uibhdd-4309.jpg"] },
      { at: "08-11T07:22", value: 15, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/kftdy2w-4499.jpg"] },
      { at: "08-13T18:11", value: 25, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/y8va9hz-5048.jpg"] },
      { at: "08-14T14:50", value: 40, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/3xgnulx-5148.jpg"] },
      { at: "08-21T17:08", value: 15, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/se3k19l-6400.jpg"] },
      { at: "08-22T09:50", value: 15, photos: ["organizations/e195f4bd-2f19-41e7-8df1-70312b33c4b8/images/ca165wy-6416.jpg"] },
    ],
    actions: [
      { at: "07-28T14:16", title: "Added chicken manure" },
      { at: "07-31T10:52", title: "Changed water due to mosquito larvae" },
      { at: "07-31T10:52", title: "Found cover to prevent mosquito return" },
    ],
  },
  {
    label: "Participant 4",
    readings: [
      { at: "07-20T11:22", value: 95, photos: ["organizations/8161b73c-7565-4a97-9efa-97f9717f94d7/images/krv856v-1000068402.jpg"] },
      { at: "07-21T08:10", value: 60, photos: ["organizations/8161b73c-7565-4a97-9efa-97f9717f94d7/images/q0aepze-1000068406.jpg"] },
      { at: "07-22T21:18", value: 25, photos: ["organizations/8161b73c-7565-4a97-9efa-97f9717f94d7/images/makt8cs-1000068420.jpg"] },
      { at: "07-23T16:51", value: 25, photos: ["organizations/8161b73c-7565-4a97-9efa-97f9717f94d7/images/dbedgkt-1000068441.jpg"] },
      { at: "07-24T09:55", value: 15, photos: ["organizations/8161b73c-7565-4a97-9efa-97f9717f94d7/images/uscgq6r-1000068442.jpg"] },
      { at: "07-26T15:26", value: 25, photos: ["organizations/8161b73c-7565-4a97-9efa-97f9717f94d7/images/v6okkjw-1000068514.jpg", "organizations/8161b73c-7565-4a97-9efa-97f9717f94d7/images/7a3fkvs-1000068515.jpg"] },
      { at: "07-27T15:51", value: 15, photos: [] },
      { at: "07-28T20:35", value: 15, photos: ["organizations/8161b73c-7565-4a97-9efa-97f9717f94d7/images/sot2klx-1000068643.jpg", "organizations/8161b73c-7565-4a97-9efa-97f9717f94d7/images/bt92rg6-1000068644.jpg"] },
    ],
    actions: [
      { at: "07-21T08:10", title: "Added Trichanthera leaves in mesh pouch for nutrient release" },
      { at: "07-23T16:51", title: "Fresh water change for Azolla fronds" },
      { at: "07-27T15:51", title: "Removal of decayed organic inputs" },
    ],
  },
  {
    label: "Participant 5",
    readings: [
      { at: "07-21T19:48", value: 15, photos: ["organizations/b4f0d9b0-2f37-4a03-9903-76d31a08543a/images/7s0w6xo-1000037197.jpg"] },
      { at: "07-30T17:17", value: 40, photos: ["organizations/b4f0d9b0-2f37-4a03-9903-76d31a08543a/images/pa3exas-1000038325.jpg"] },
      { at: "07-30T17:19", value: 40, photos: ["organizations/b4f0d9b0-2f37-4a03-9903-76d31a08543a/images/d265csy-1000038325.jpg"] },
      { at: "07-31T13:42", value: 60, photos: ["organizations/b4f0d9b0-2f37-4a03-9903-76d31a08543a/images/cdukvg1-1000038398.jpg"] },
      { at: "07-31T13:45", value: 40, photos: ["organizations/b4f0d9b0-2f37-4a03-9903-76d31a08543a/images/zf5p2yb-1000038325.jpg"] },
      { at: "07-31T13:46", value: 60, photos: ["organizations/b4f0d9b0-2f37-4a03-9903-76d31a08543a/images/zdbjh1u-1000038398.jpg"] },
      { at: "07-31T13:47", value: 40, photos: ["organizations/b4f0d9b0-2f37-4a03-9903-76d31a08543a/images/mzf3sg0-1000038325.jpg"] },
      { at: "07-31T13:47", value: 60, photos: ["organizations/b4f0d9b0-2f37-4a03-9903-76d31a08543a/images/mzf3sg0-1000038325.jpg"] },
      { at: "08-02T07:13", value: 60, photos: ["organizations/b4f0d9b0-2f37-4a03-9903-76d31a08543a/images/raj8os0-1000038865.jpg"] },
    ],
    actions: [
    ],
  },
  {
    label: "Participant 6",
    readings: [
      { at: "07-21T17:21", value: 30, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/tvdkxkg-IMG_2802.jpeg", "organizations/00000000-0000-0000-0000-000000000001/images/tdo3u5q-IMG_2803.jpeg", "organizations/00000000-0000-0000-0000-000000000001/images/xkcw2oa-IMG_2804.jpeg", "organizations/00000000-0000-0000-0000-000000000001/images/gq74wni-IMG_2805.jpeg", "organizations/00000000-0000-0000-0000-000000000001/images/i0qcae1-IMG_2806.jpeg", "organizations/00000000-0000-0000-0000-000000000001/images/ungyetm-IMG_2807.jpeg"] },
      { at: "07-22T20:08", value: 40, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/b8s2z2k-IMG_2818.jpeg", "organizations/00000000-0000-0000-0000-000000000001/images/17hzvlc-IMG_2817.jpeg"] },
      { at: "07-26T11:47", value: 25, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/hf87403-IMG_2917.jpeg", "organizations/00000000-0000-0000-0000-000000000001/images/f3nfusf-IMG_2916.jpeg", "organizations/00000000-0000-0000-0000-000000000001/images/ge8nck3-IMG_2873.jpeg"] },
      { at: "08-04T12:41", value: 25, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/zjx33xu-IMG_3141.jpeg", "organizations/00000000-0000-0000-0000-000000000001/images/zpj679y-IMG_3186.jpeg", "organizations/00000000-0000-0000-0000-000000000001/images/5tk3k8t-IMG_3141.jpeg", "organizations/00000000-0000-0000-0000-000000000001/images/4efeqkd-IMG_2916.jpeg"] },
      { at: "08-21T20:17", value: 15, photos: ["organizations/00000000-0000-0000-0000-000000000001/images/ar2pgmo-IMG_3677.jpeg", "organizations/00000000-0000-0000-0000-000000000001/images/d7t4yij-IMG_3682.jpeg", "organizations/00000000-0000-0000-0000-000000000001/images/2yj2x1w-IMG_3212.jpeg"] },
    ],
    actions: [
      { at: "07-22T20:08", title: "Added fish bones and egg shells" },
      { at: "07-22T20:08", title: "Tried using native sunflower" },
    ],
  },
  {
    label: "Participant 7",
    readings: [
      { at: "07-20T10:55", value: 60, photos: ["organizations/7101170d-6c5c-4975-909f-813b15269204/images/5yret1m-1000035977.jpg"] },
      { at: "07-21T10:27", value: 60, photos: ["organizations/7101170d-6c5c-4975-909f-813b15269204/images/mp07sv5-1000036003.jpg", "organizations/7101170d-6c5c-4975-909f-813b15269204/images/7kjtkdt-1000036004.jpg"] },
      { at: "07-22T20:53", value: 70, photos: ["organizations/7101170d-6c5c-4975-909f-813b15269204/images/x2s6xcj-1000036022.jpg", "organizations/7101170d-6c5c-4975-909f-813b15269204/images/da57sa6-1000036021.jpg"] },
      { at: "07-23T20:20", value: 15, photos: ["organizations/7101170d-6c5c-4975-909f-813b15269204/images/zn9n0ue-1000036035.jpg"] },
    ],
    actions: [
      { at: "07-21T10:27", title: "Transferred plants to small washbowl container" },
      { at: "07-21T10:27", title: "Placed duckweed and 3 azolla in sunlight location" },
      { at: "07-21T10:27", title: "Added fertilizer-mixed water with chicken manure" },
    ],
  },
  {
    label: "Participant 8",
    readings: [
      { at: "07-20T11:01", value: 80, photos: ["organizations/a893eff0-6168-4c77-b781-1d68d6cf2589/images/lqzhj52-17267.jpg"] },
    ],
    actions: [
    ],
  },
  {
    label: "Participant 9",
    readings: [
      { at: "07-20T14:32", value: 85, photos: ["organizations/3e34261e-df7f-4266-b6c4-bd03468cbda3/images/0155wzu-IMG20260720143226.jpg"] },
    ],
    actions: [
    ],
  },
];
