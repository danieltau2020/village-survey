import { useState, useEffect } from "react";

// ========== REGION → VILLAGE MAPPING (from CSV) ==========
const REGION_VILLAGES = {
  "Mine Villages": [
    { id: 1, code: 101, name: "Atemkit" },
    { id: 2, code: 102, name: "Bultem" },
    { id: 3, code: 103, name: "Finalbin" },
    { id: 4, code: 104, name: "Kavorabip" },
    { id: 5, code: 105, name: "Migalsimbip" },
    { id: 6, code: 106, name: "Wangbin" },
  ],
  "North Ok Tedi": [
    { id: 7, code: 201, name: "Ankit" },
    { id: 8, code: 202, name: "Boliwogam" },
    { id: 9, code: 203, name: "Boungkim" },
    { id: 10, code: 204, name: "Bumbin" },
    { id: 11, code: 205, name: "Derongo" },
    { id: 12, code: 206, name: "Digam" },
    { id: 13, code: 207, name: "Haidawogam" },
    { id: 14, code: 208, name: "Kaventikin" },
    { id: 15, code: 209, name: "Kolebon" },
    { id: 16, code: 210, name: "Korkit" },
    { id: 17, code: 211, name: "Kumguit" },
    { id: 18, code: 212, name: "Ningerum Tamaro" },
    { id: 19, code: 213, name: "Nioksikwi" },
    { id: 20, code: 214, name: "Ok Teditau" },
    { id: 21, code: 215, name: "Walawam" },
    { id: 22, code: 216, name: "Wogam" },
    { id: 23, code: 217, name: "Wombon" },
    { id: 24, code: 218, name: "Wurimkanatgo" },
  ],
  "Lower Ok Tedi": [
    { id: 25, code: 301, name: "Ambaga" },
    { id: 26, code: 302, name: "Atkamba" },
    { id: 27, code: 303, name: "Bige" },
    { id: 28, code: 304, name: "Birimkamba" },
    { id: 29, code: 305, name: "Bongabun" },
    { id: 30, code: 306, name: "Demasuke" },
    { id: 31, code: 307, name: "Dome" },
    { id: 32, code: 308, name: "Ieran" },
    { id: 33, code: 309, name: "Iogi" },
    { id: 34, code: 310, name: "Kawok" },
    { id: 35, code: 311, name: "Komokpin" },
    { id: 36, code: 312, name: "Konkonda" },
    { id: 37, code: 313, name: "Kungembit" },
    { id: 38, code: 314, name: "Kungim" },
    { id: 39, code: 315, name: "Kwiape" },
    { id: 40, code: 316, name: "Miamrae" },
    { id: 41, code: 317, name: "Putmambin" },
    { id: 42, code: 318, name: "Sarae" },
    { id: 43, code: 319, name: "Senamrae" },
    { id: 44, code: 320, name: "Solnae" },
  ],
  Highway: [
    { id: 45, code: 401, name: "Awin Tamaro" },
    { id: 46, code: 402, name: "Briompenai" },
    { id: 47, code: 403, name: "Dande 1" },
    { id: 48, code: 404, name: "Dande 2" },
    { id: 49, code: 405, name: "Gii" },
    { id: 50, code: 406, name: "Gre" },
    { id: 51, code: 407, name: "Grehsore" },
    { id: 52, code: 408, name: "Grengas" },
    { id: 53, code: 409, name: "Hiorinkia" },
    { id: 54, code: 410, name: "Hoponai" },
    { id: 55, code: 411, name: "Hosokumgu" },
    { id: 56, code: 412, name: "Hosonae" },
    { id: 57, code: 413, name: "Ienkenai" },
    { id: 58, code: 414, name: "Ipoknai" },
    { id: 59, code: 415, name: "Kasrenai" },
    { id: 60, code: 416, name: "Kwiloknai" },
    { id: 61, code: 417, name: "Matkomnai" },
    { id: 62, code: 418, name: "Menumsore" },
    { id: 63, code: 419, name: "Miamsomnai" },
    { id: 64, code: 420, name: "Mimigire" },
    { id: 65, code: 421, name: "Pampenai" },
    { id: 66, code: 422, name: "Rarengre" },
    { id: 67, code: 423, name: "Rudmesuke" },
    { id: 68, code: 424, name: "Sisimakam" },
    { id: 69, code: 425, name: "Tapko" },
    { id: 70, code: 426, name: "Timindemesuke" },
    { id: 71, code: 427, name: "Tiomnai" },
    { id: 72, code: 428, name: "Tope" },
    { id: 73, code: 429, name: "Wangenai" },
  ],
  "Middle Fly": [
    { id: 74, code: 501, name: "Aiambak" },
    { id: 75, code: 502, name: "Bosset" },
    { id: 76, code: 503, name: "Erecta" },
    { id: 77, code: 504, name: "Karemgo" },
    { id: 78, code: 505, name: "Kasa" },
    { id: 79, code: 506, name: "Kaviananga" },
    { id: 80, code: 507, name: "Komovai" },
    { id: 81, code: 508, name: "Kuem" },
    { id: 82, code: 509, name: "Kukujaba" },
    { id: 83, code: 510, name: "Levame" },
    { id: 84, code: 511, name: "Manda" },
    { id: 85, code: 512, name: "Membok" },
    { id: 86, code: 513, name: "Mepu" },
    { id: 87, code: 514, name: "Mipan" },
    { id: 88, code: 515, name: "Moian" },
    { id: 159, code: 519, name: "Obo" },
    { id: 89, code: 516, name: "Owa" },
    { id: 90, code: 517, name: "Wangawanga" },
    { id: 91, code: 518, name: "Yulawas" },
  ],
  "Suki Fly Gogo": [
    { id: 92, code: 601, name: "Aewe" },
    { id: 93, code: 602, name: "Baidowa" },
    { id: 94, code: 603, name: "Dede Wasua" },
    { id: 95, code: 604, name: "Dewara" },
    { id: 96, code: 605, name: "Eniyawa Duru" },
    { id: 97, code: 606, name: "Gwaku" },
    { id: 98, code: 607, name: "Kautru" },
    { id: 99, code: 608, name: "Kiru" },
    { id: 100, code: 609, name: "Lewada" },
    { id: 101, code: 610, name: "Pukaduka #1" },
    { id: 102, code: 611, name: "Pukaduka #2" },
    { id: 103, code: 612, name: "Riti" },
    { id: 104, code: 613, name: "Sapuka" },
    { id: 105, code: 614, name: "Serki" },
    { id: 106, code: 615, name: "Sialowa" },
    { id: 107, code: 616, name: "Suame" },
  ],
  Manawete: [
    { id: 108, code: 701, name: "Arato" },
    { id: 109, code: 702, name: "Aberegerema" },
    { id: 110, code: 703, name: "Damera" },
    { id: 111, code: 704, name: "Doumori" },
    { id: 112, code: 705, name: "Kabaturi" },
    { id: 113, code: 706, name: "Kawiapo" },
    { id: 114, code: 707, name: "Kea" },
    { id: 115, code: 708, name: "Kename" },
    { id: 116, code: 709, name: "Kenedibi" },
    { id: 117, code: 710, name: "Maduduwo" },
    { id: 118, code: 711, name: "Maipani" },
    { id: 119, code: 712, name: "Pagona #1" },
    { id: 120, code: 713, name: "Pagona #2" },
    { id: 121, code: 714, name: "Pedaya #1" },
    { id: 122, code: 715, name: "Pedaya #2" },
    { id: 123, code: 716, name: "Sagero" },
    { id: 124, code: 717, name: "Tire'ere" },
    { id: 125, code: 718, name: "Urio" },
    { id: 126, code: 719, name: "Waliyama" },
    { id: 127, code: 720, name: "Wariobodoro" },
  ],
  Kiwaba: [
    { id: 128, code: 801, name: "Agobaro" },
    { id: 129, code: 802, name: "Aibinio" },
    { id: 130, code: 803, name: "Buria" },
    { id: 131, code: 804, name: "Gesowa" },
    { id: 132, code: 805, name: "Iasa" },
    { id: 133, code: 806, name: "Ipisia" },
    { id: 134, code: 807, name: "Isumo" },
    { id: 135, code: 808, name: "Kubira" },
    { id: 136, code: 809, name: "Oromosapua" },
    { id: 137, code: 810, name: "Sagapari" },
    { id: 138, code: 811, name: "Saguane" },
    { id: 139, code: 812, name: "Samari" },
    { id: 140, code: 813, name: "Wapaura" },
    { id: 141, code: 814, name: "Wapi" },
    { id: 142, code: 815, name: "Sepe Auti" },
    { id: 143, code: 816, name: "U'Uwo" },
  ],
  Dudi: [
    { id: 144, code: 901, name: "Aduru" },
    { id: 145, code: 902, name: "Baramura" },
    { id: 146, code: 903, name: "Daware" },
    { id: 147, code: 904, name: "Kadawa" },
    { id: 148, code: 905, name: "Katatai" },
    { id: 149, code: 906, name: "Koabu" },
    { id: 150, code: 907, name: "Madame" },
    { id: 151, code: 908, name: "Madiri (Tirio 1)" },
    { id: 152, code: 909, name: "Mutam" },
    { id: 153, code: 910, name: "Parama" },
    { id: 154, code: 911, name: "Severemabu" },
    { id: 155, code: 912, name: "Sui" },
    { id: 156, code: 913, name: "Tapila" },
    { id: 157, code: 914, name: "Tirio 2" },
    { id: 158, code: 915, name: "Wederehiamo" },
  ],
};

const REGION_LIST = Object.keys(REGION_VILLAGES);

const INITIAL_STATE = {
  // Header
  regionName: "",
  villageName: "",
  villageCode: "",
  villageId: "",
  province: "",
  district: "",
  llg: "",
  wardName: "",
  wardNumber: "",
  latitude: "",
  longitude: "",
  councilor: "",
  councilorPhone: "",
  vpc: "",
  vpcPhone: "",
  recorder: "",
  recorderPhone: "",
  womenLeader: "",
  womenLeaderPhone: "",
  youthLeader: "",
  youthLeaderPhone: "",
  churchLeader: "",
  churchLeaderPhone: "",
  magistrate: "",
  magistratePhone: "",
  enumerator: "",

  // Section 1
  population: "",
  households: "",
  employedCount: "",

  // Section 2
  educationAccess: [
    {
      type: "Elementary / Primary School",
      inVillage: "",
      nearestLocation: "",
      travelMode: "",
      travelTime: "",
    },
    {
      type: "High / Secondary School",
      inVillage: "",
      nearestLocation: "",
      travelMode: "",
      travelTime: "",
    },
  ],
  elementaryChildren: "",
  elementaryTeachers: "",
  cmcaFunding: "",

  // Section 3
  healthAccess: [
    {
      type: "Aid Post / Basic Health",
      nearestLocation: "",
      travelMode: "",
      travelTime: "",
    },
    {
      type: "CHNS Clinic (Maternal)",
      nearestLocation: "",
      travelMode: "",
      travelTime: "",
    },
    {
      type: "Health Centre / Hospital",
      nearestLocation: "",
      travelMode: "",
      travelTime: "",
    },
  ],
  residentCHW: "",
  waterSource: "",
  waterOther: "",
  waterTime: "",
  waterYearRound: "",
  toiletType: "",

  // Section 4
  accessibility: "",
  lightSource: "",
  electricityOwner: "",
  mobileCoverage: "",

  // Section 5
  mainMarket: "",
  mainGoods: [],
  marketFrequency: "",
  sellersCount: "",
  avgIncome: "",
  travelModeMarket: "",
  timeToMarket: "",
  challenges: [],
  otherChallenge: "",

  // Section 6
  wdc: "",
  vpcCommittee: "",
  churches: "",
  womensGroup: "",
  youthGroup: "",
  communityPolice: "",
  bankingAgent: "",
  internet: "",

  // Section 7
  lawOrderProblems: "",
  lawOrderIssues: ["", "", ""],
  devPriorities: [],
  otherPriority: "",
  prioritiesIdentifiedBy: "",
  villagersApprove: "",

  // Section 8
  womenInvolved: "",
  womenInvolvementLevel: "",
  leaderCooperation: "",
  cboFboNgo: "",
  ngoList: ["", "", ""],
};

const TRAVEL_MODES = ["Walk", "Road", "Water", "Air"];
const TRAVEL_TIMES = ["<30m", "30-60m", "1-2h", ">2h"];

export default function App() {
  const [form, setForm] = useState(() => {
    try {
      const saved = localStorage.getItem("villageSurvey");
      return saved ? { ...INITIAL_STATE, ...JSON.parse(saved) } : INITIAL_STATE;
    } catch {
      return INITIAL_STATE;
    }
  });

  useEffect(() => {
    const t = setTimeout(() => {
      localStorage.setItem("villageSurvey", JSON.stringify(form));
    }, 400);
    return () => clearTimeout(t);
  }, [form]);

  const upd = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const updTable = (key, idx, field, value) =>
    setForm((f) => {
      const arr = [...f[key]];
      arr[idx] = { ...arr[idx], [field]: value };
      return { ...f, [key]: arr };
    });
  const updArr = (key, idx, value) =>
    setForm((f) => {
      const a = [...f[key]];
      a[idx] = value;
      return { ...f, [key]: a };
    });
  const toggleMulti = (key, value) =>
    setForm((f) => ({
      ...f,
      [key]: f[key].includes(value)
        ? f[key].filter((v) => v !== value)
        : [...f[key], value],
    }));

  // Handle region change — reset village
  const handleRegionChange = (region) => {
    setForm((f) => ({
      ...f,
      regionName: region,
      villageName: "",
      villageCode: "",
      villageId: "",
    }));
  };

  // Handle village change — store name + code + id
  const handleVillageChange = (villageName) => {
    const villages = REGION_VILLAGES[form.regionName] || [];
    const selected = villages.find((v) => v.name === villageName);
    setForm((f) => ({
      ...f,
      villageName: villageName,
      villageCode: selected ? selected.code : "",
      villageId: selected ? selected.id : "",
    }));
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(form, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `survey-${(form.villageName || "village").replace(/\s+/g, "_")}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportCSV = () => {
    const flatData = {
      regionName: form.regionName,
      villageName: form.villageName,
      villageCode: form.villageCode,
      villageId: form.villageId,
      province: form.province,
      district: form.district,
      llg: form.llg,
      wardName: form.wardName,
      wardNumber: form.wardNumber,
      latitude: form.latitude,
      longitude: form.longitude,
      councilor: form.councilor,
      councilorPhone: form.councilorPhone,
      vpc: form.vpc,
      vpcPhone: form.vpcPhone,
      recorder: form.recorder,
      recorderPhone: form.recorderPhone,
      womenLeader: form.womenLeader,
      womenLeaderPhone: form.womenLeaderPhone,
      youthLeader: form.youthLeader,
      youthLeaderPhone: form.youthLeaderPhone,
      churchLeader: form.churchLeader,
      churchLeaderPhone: form.churchLeaderPhone,
      magistrate: form.magistrate,
      magistratePhone: form.magistratePhone,
      enumerator: form.enumerator,
      population: form.population,
      households: form.households,
      employedCount: form.employedCount,
      elementarySchoolInVillage: form.educationAccess[0].inVillage,
      elementarySchoolNearest: form.educationAccess[0].nearestLocation,
      elementarySchoolTravelMode: form.educationAccess[0].travelMode,
      elementarySchoolTravelTime: form.educationAccess[0].travelTime,
      highSchoolInVillage: form.educationAccess[1].inVillage,
      highSchoolNearest: form.educationAccess[1].nearestLocation,
      highSchoolTravelMode: form.educationAccess[1].travelMode,
      highSchoolTravelTime: form.educationAccess[1].travelTime,
      elementaryChildren: form.elementaryChildren,
      elementaryTeachers: form.elementaryTeachers,
      cmcaFunding: form.cmcaFunding,
      aidPostNearest: form.healthAccess[0].nearestLocation,
      aidPostTravelMode: form.healthAccess[0].travelMode,
      aidPostTravelTime: form.healthAccess[0].travelTime,
      chnsNearest: form.healthAccess[1].nearestLocation,
      chnsTravelMode: form.healthAccess[1].travelMode,
      chnsTravelTime: form.healthAccess[1].travelTime,
      hospitalNearest: form.healthAccess[2].nearestLocation,
      hospitalTravelMode: form.healthAccess[2].travelMode,
      hospitalTravelTime: form.healthAccess[2].travelTime,
      residentCHW: form.residentCHW,
      waterSource: form.waterSource,
      waterOther: form.waterOther,
      waterTime: form.waterTime,
      waterYearRound: form.waterYearRound,
      toiletType: form.toiletType,
      accessibility: form.accessibility,
      lightSource: form.lightSource,
      electricityOwner: form.electricityOwner,
      mobileCoverage: form.mobileCoverage,
      mainMarket: form.mainMarket,
      mainGoods: form.mainGoods.join("; "),
      marketFrequency: form.marketFrequency,
      sellersCount: form.sellersCount,
      avgIncome: form.avgIncome,
      travelModeMarket: form.travelModeMarket,
      timeToMarket: form.timeToMarket,
      challenges: form.challenges.join("; "),
      otherChallenge: form.otherChallenge,
      wdc: form.wdc,
      vpcCommittee: form.vpcCommittee,
      churches: form.churches,
      womensGroup: form.womensGroup,
      youthGroup: form.youthGroup,
      communityPolice: form.communityPolice,
      bankingAgent: form.bankingAgent,
      internet: form.internet,
      lawOrderProblems: form.lawOrderProblems,
      lawOrderIssue1: form.lawOrderIssues[0],
      lawOrderIssue2: form.lawOrderIssues[1],
      lawOrderIssue3: form.lawOrderIssues[2],
      devPriorities: form.devPriorities.join("; "),
      otherPriority: form.otherPriority,
      prioritiesIdentifiedBy: form.prioritiesIdentifiedBy,
      villagersApprove: form.villagersApprove,
      womenInvolved: form.womenInvolved,
      womenInvolvementLevel: form.womenInvolvementLevel,
      leaderCooperation: form.leaderCooperation,
      cboFboNgo: form.cboFboNgo,
      ngo1: form.ngoList[0],
      ngo2: form.ngoList[1],
      ngo3: form.ngoList[2],
      exportDate: new Date().toISOString(),
    };

    const headers = Object.keys(flatData);
    const values = headers.map((h) => {
      let val = flatData[h];
      if (
        typeof val === "string" &&
        (val.includes(",") || val.includes('"') || val.includes("\n"))
      ) {
        val = '"' + val.replace(/"/g, '""') + '"';
      } else if (val === null || val === undefined) {
        val = "";
      }
      return val;
    });

    const csvContent = [headers.join(","), values.join(",")].join("\n");
    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `survey-${(form.villageName || "village").replace(/\s+/g, "_")}-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetForm = () => {
    if (confirm("Reset ALL survey data? This cannot be undone.")) {
      setForm(INITIAL_STATE);
      localStorage.removeItem("villageSurvey");
    }
  };

  const printForm = () => window.print();

  const progress = () => {
    const keys = Object.keys(INITIAL_STATE).filter(
      (k) =>
        ![
          "educationAccess",
          "healthAccess",
          "lawOrderIssues",
          "ngoList",
          "mainGoods",
          "challenges",
          "devPriorities",
        ].includes(k),
    );
    const filled = keys.filter((k) => {
      const v = form[k];
      return Array.isArray(v) ? v.length > 0 : v !== "" && v !== null;
    }).length;
    return Math.round((filled / keys.length) * 100);
  };

  // Get villages for selected region
  const availableVillages = REGION_VILLAGES[form.regionName] || [];

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <h1>🏘️ Village Socioeconomic Assessment Survey</h1>
          <span className="subtitle">
            CMCA Communities • Field Data Collection
          </span>
        </div>
        <div className="actions">
          <span className="progress-pill">Progress: {progress()}%</span>
          <button onClick={printForm} title="Print">
            🖨️ Print
          </button>
          <button onClick={exportJSON} title="Export JSON">
            💾 JSON
          </button>
          <button
            onClick={exportCSV}
            className="primary"
            title="Export CSV for Excel"
          >
            📊 CSV
          </button>
          <button onClick={resetForm} className="danger" title="Reset">
            🗑️ Reset
          </button>
        </div>
      </header>

      <nav className="section-nav">
        {[
          "Header",
          "Population",
          "Education",
          "Health",
          "Infrastructure",
          "Economy",
          "Services",
          "Social",
          "Strength",
        ].map((s, i) => (
          <a key={s} href={`#sec-${i}`}>
            {s}
          </a>
        ))}
      </nav>

      <main className="container">
        {/* HEADER */}
        <section id="sec-0" className="card">
          <h2>📍 Village & Contact Information</h2>
          <div className="grid-2">
            {/* REGION DROPDOWN */}
            <Field label="Region Name *">
              <select
                value={form.regionName}
                onChange={(e) => handleRegionChange(e.target.value)}
              >
                <option value="">-- Select Region --</option>
                {REGION_LIST.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </Field>

            {/* VILLAGE DROPDOWN (cascading) */}
            <Field label="Village Name *">
              <select
                value={form.villageName}
                onChange={(e) => handleVillageChange(e.target.value)}
                disabled={!form.regionName}
              >
                <option value="">
                  {form.regionName
                    ? "-- Select Village --"
                    : "Select a Region first"}
                </option>
                {availableVillages.map((v) => (
                  <option key={v.id} value={v.name}>
                    {v.name} (Code: {v.code})
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Province">
              <input
                value={form.province}
                onChange={(e) => upd("province", e.target.value)}
              />
            </Field>
            <Field label="District">
              <input
                value={form.district}
                onChange={(e) => upd("district", e.target.value)}
              />
            </Field>
            <Field label="LLG">
              <input
                value={form.llg}
                onChange={(e) => upd("llg", e.target.value)}
              />
            </Field>
            <Field label="Ward Name">
              <input
                value={form.wardName}
                onChange={(e) => upd("wardName", e.target.value)}
              />
            </Field>
            <Field label="Ward Number">
              <input
                value={form.wardNumber}
                onChange={(e) => upd("wardNumber", e.target.value)}
              />
            </Field>
            <Field label="Latitude">
              <input
                value={form.latitude}
                onChange={(e) => upd("latitude", e.target.value)}
              />
            </Field>
            <Field label="Longitude">
              <input
                value={form.longitude}
                onChange={(e) => upd("longitude", e.target.value)}
              />
            </Field>
          </div>

          {form.villageName && (
            <div className="info-banner">
              ✅ Selected: <strong>{form.villageName}</strong> (Village Code:{" "}
              {form.villageCode}, Region: {form.regionName})
            </div>
          )}

          <h3>Key Contacts</h3>
          <div className="grid-2">
            <ContactRow
              label="Councilor"
              name={form.councilor}
              phone={form.councilorPhone}
              onName={(v) => upd("councilor", v)}
              onPhone={(v) => upd("councilorPhone", v)}
            />
            <ContactRow
              label="VPC"
              name={form.vpc}
              phone={form.vpcPhone}
              onName={(v) => upd("vpc", v)}
              onPhone={(v) => upd("vpcPhone", v)}
            />
            <ContactRow
              label="Village Recorder"
              name={form.recorder}
              phone={form.recorderPhone}
              onName={(v) => upd("recorder", v)}
              onPhone={(v) => upd("recorderPhone", v)}
            />
            <ContactRow
              label="Women Leader"
              name={form.womenLeader}
              phone={form.womenLeaderPhone}
              onName={(v) => upd("womenLeader", v)}
              onPhone={(v) => upd("womenLeaderPhone", v)}
            />
            <ContactRow
              label="Youth Leader"
              name={form.youthLeader}
              phone={form.youthLeaderPhone}
              onName={(v) => upd("youthLeader", v)}
              onPhone={(v) => upd("youthLeaderPhone", v)}
            />
            <ContactRow
              label="Church Leader"
              name={form.churchLeader}
              phone={form.churchLeaderPhone}
              onName={(v) => upd("churchLeader", v)}
              onPhone={(v) => upd("churchLeaderPhone", v)}
            />
            <ContactRow
              label="Village Court Magistrate"
              name={form.magistrate}
              phone={form.magistratePhone}
              onName={(v) => upd("magistrate", v)}
              onPhone={(v) => upd("magistratePhone", v)}
            />
            <Field label="Enumerator Name">
              <input
                value={form.enumerator}
                onChange={(e) => upd("enumerator", e.target.value)}
              />
            </Field>
          </div>
        </section>

        {/* SECTION 1 */}
        <section id="sec-1" className="card">
          <h2>👥 Section 1: Population & Employment</h2>
          <div className="grid-3">
            <Field label="1. Current population">
              <input
                type="number"
                value={form.population}
                onChange={(e) => upd("population", e.target.value)}
              />
            </Field>
            <Field label="2. Number of households">
              <input
                type="number"
                value={form.households}
                onChange={(e) => upd("households", e.target.value)}
              />
            </Field>
            <Field label="3. People working for Govt/NGOs/FBOs/Private">
              <input
                type="number"
                value={form.employedCount}
                onChange={(e) => upd("employedCount", e.target.value)}
              />
            </Field>
          </div>
          <p className="hint">
            Note: Total population & household count will be pulled from 2026
            Census data.
          </p>
        </section>

        {/* SECTION 2 */}
        <section id="sec-2" className="card">
          <h2>🎓 Section 2: Education</h2>
          <h3>4. Education Access</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>In Village (Y/N)</th>
                <th>Nearest Location</th>
                <th>Travel Mode</th>
                <th>One-Way Travel Time</th>
              </tr>
            </thead>
            <tbody>
              {form.educationAccess.map((row, i) => (
                <tr key={i}>
                  <td>
                    <strong>{row.type}</strong>
                  </td>
                  <td>
                    <input
                      value={row.inVillage}
                      onChange={(e) =>
                        updTable(
                          "educationAccess",
                          i,
                          "inVillage",
                          e.target.value,
                        )
                      }
                      placeholder="Y/N"
                    />
                  </td>
                  <td>
                    <input
                      value={row.nearestLocation}
                      onChange={(e) =>
                        updTable(
                          "educationAccess",
                          i,
                          "nearestLocation",
                          e.target.value,
                        )
                      }
                    />
                  </td>
                  <td>
                    <select
                      value={row.travelMode}
                      onChange={(e) =>
                        updTable(
                          "educationAccess",
                          i,
                          "travelMode",
                          e.target.value,
                        )
                      }
                    >
                      <option value="">--</option>
                      {TRAVEL_MODES.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <select
                      value={row.travelTime}
                      onChange={(e) =>
                        updTable(
                          "educationAccess",
                          i,
                          "travelTime",
                          e.target.value,
                        )
                      }
                    >
                      <option value="">--</option>
                      {TRAVEL_TIMES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="grid-3">
            <Field label="5.1 Approx. children attending Elementary/Primary">
              <input
                type="number"
                value={form.elementaryChildren}
                onChange={(e) => upd("elementaryChildren", e.target.value)}
              />
            </Field>
            <Field label="5.2 Approx. teachers">
              <input
                type="number"
                value={form.elementaryTeachers}
                onChange={(e) => upd("elementaryTeachers", e.target.value)}
              />
            </Field>
            <Field label="6. CMCA Trust funding?">
              <select
                value={form.cmcaFunding}
                onChange={(e) => upd("cmcaFunding", e.target.value)}
              >
                <option value="">--</option>
                <option>Yes</option>
                <option>No</option>
                <option>Don't Know</option>
              </select>
            </Field>
          </div>
        </section>

        {/* SECTION 3 */}
        <section id="sec-3" className="card">
          <h2>🏥 Section 3: Health, Water & Sanitation</h2>
          <h3>7. Health Service Access</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Nearest Location</th>
                <th>Travel Mode</th>
                <th>One-Way Travel Time</th>
              </tr>
            </thead>
            <tbody>
              {form.healthAccess.map((row, i) => (
                <tr key={i}>
                  <td>
                    <strong>{row.type}</strong>
                  </td>
                  <td>
                    <input
                      value={row.nearestLocation}
                      onChange={(e) =>
                        updTable(
                          "healthAccess",
                          i,
                          "nearestLocation",
                          e.target.value,
                        )
                      }
                    />
                  </td>
                  <td>
                    <select
                      value={row.travelMode}
                      onChange={(e) =>
                        updTable(
                          "healthAccess",
                          i,
                          "travelMode",
                          e.target.value,
                        )
                      }
                    >
                      <option value="">--</option>
                      {TRAVEL_MODES.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <select
                      value={row.travelTime}
                      onChange={(e) =>
                        updTable(
                          "healthAccess",
                          i,
                          "travelTime",
                          e.target.value,
                        )
                      }
                    >
                      <option value="">--</option>
                      {TRAVEL_TIMES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="grid-2">
            <Field label="8. Resident CHW or Midwife?">
              <Radio
                name="residentCHW"
                value={form.residentCHW}
                options={["Yes", "No"]}
                onChange={(v) => upd("residentCHW", v)}
              />
            </Field>

            <Field label="9. Main drinking water source">
              <select
                value={form.waterSource}
                onChange={(e) => upd("waterSource", e.target.value)}
              >
                <option value="">-- Select --</option>
                <option>Piped</option>
                <option>Rainwater</option>
                <option>Well (pump)</option>
                <option>Well (no pump)</option>
                <option>Tank</option>
                <option>River / Spring / Creek</option>
                <option>Other</option>
              </select>
            </Field>

            {form.waterSource === "Other" && (
              <Field label="9. Other water source (specify)">
                <input
                  value={form.waterOther}
                  onChange={(e) => upd("waterOther", e.target.value)}
                />
              </Field>
            )}

            <Field label="10. Time to collect & return with water">
              <select
                value={form.waterTime}
                onChange={(e) => upd("waterTime", e.target.value)}
              >
                <option value="">-- Select --</option>
                <option>In village</option>
                <option>&lt;15m</option>
                <option>15-30m</option>
                <option>30-60m</option>
                <option>1-2h</option>
                <option>&gt;2h</option>
              </select>
            </Field>

            <Field label="11. Water available year-round?">
              <Radio
                name="waterYearRound"
                value={form.waterYearRound}
                options={["Yes", "No"]}
                onChange={(v) => upd("waterYearRound", v)}
              />
            </Field>

            <Field label="12. Most common toilet type">
              <select
                value={form.toiletType}
                onChange={(e) => upd("toiletType", e.target.value)}
              >
                <option value="">-- Select --</option>
                <option>Flush</option>
                <option>Pit Latrine</option>
                <option>Closet over river</option>
                <option>Bush</option>
                <option>None</option>
              </select>
            </Field>
          </div>
        </section>

        {/* SECTION 4 */}
        <section id="sec-4" className="card">
          <h2>🛣️ Section 4: Infrastructure & Communication</h2>
          <div className="grid-2">
            <Field label="13. Accessibility to this village">
              <select
                value={form.accessibility}
                onChange={(e) => upd("accessibility", e.target.value)}
              >
                <option value="">-- Select --</option>
                <option>Road</option>
                <option>Water</option>
                <option>Sea</option>
                <option>Air</option>
              </select>
            </Field>
            <Field label="14. Main light source for most households">
              <select
                value={form.lightSource}
                onChange={(e) => upd("lightSource", e.target.value)}
              >
                <option value="">-- Select --</option>
                <option>PNG Power/Grid</option>
                <option>Ok Tedi Power/Grid</option>
                <option>Solar light</option>
                <option>Generator</option>
                <option>Kerosene</option>
                <option>Candles</option>
                <option>Torch</option>
                <option>Firewood</option>
              </select>
            </Field>
            <Field label="15. Who owns the main electricity power source?">
              <select
                value={form.electricityOwner}
                onChange={(e) => upd("electricityOwner", e.target.value)}
              >
                <option value="">-- Select --</option>
                <option>Individual</option>
                <option>Community</option>
                <option>Church</option>
                <option>School</option>
                <option>Private company</option>
                <option>Government</option>
              </select>
            </Field>
            <Field label="16. Mobile coverage in this village">
              <select
                value={form.mobileCoverage}
                onChange={(e) => upd("mobileCoverage", e.target.value)}
              >
                <option value="">-- Select --</option>
                <option>Excellent</option>
                <option>Good</option>
                <option>Fair</option>
                <option>Poor</option>
                <option>No coverage</option>
              </select>
            </Field>
          </div>
        </section>

        {/* SECTION 5 */}
        <section id="sec-5" className="card">
          <h2>💼 Section 5: Economic Activities</h2>
          <div className="grid-2">
            <Field label="17. Main market used">
              <select
                value={form.mainMarket}
                onChange={(e) => upd("mainMarket", e.target.value)}
              >
                <option value="">-- Select --</option>
                <option>In this village</option>
                <option>Local market</option>
                <option>Town market</option>
              </select>
            </Field>
            <Field label="19. Market frequency">
              <select
                value={form.marketFrequency}
                onChange={(e) => upd("marketFrequency", e.target.value)}
              >
                <option value="">-- Select --</option>
                <option>Daily</option>
                <option>Weekly</option>
                <option>Fortnightly</option>
                <option>Monthly</option>
              </select>
            </Field>
            <Field label="20. Avg. number of sellers on market day">
              <select
                value={form.sellersCount}
                onChange={(e) => upd("sellersCount", e.target.value)}
              >
                <option value="">-- Select --</option>
                <option>&lt;10</option>
                <option>10+</option>
                <option>None</option>
              </select>
            </Field>
            <Field label="21. Average income per seller per market day">
              <select
                value={form.avgIncome}
                onChange={(e) => upd("avgIncome", e.target.value)}
              >
                <option value="">-- Select --</option>
                <option>&lt;K50</option>
                <option>K50-K100</option>
                <option>K101-250</option>
                <option>&gt;K250</option>
              </select>
            </Field>
            <Field label="22. Travel mode to market">
              <select
                value={form.travelModeMarket}
                onChange={(e) => upd("travelModeMarket", e.target.value)}
              >
                <option value="">-- Select --</option>
                <option>Walk</option>
                <option>Road</option>
                <option>Water</option>
                <option>Sea</option>
              </select>
            </Field>
            <Field label="23. Time to reach market">
              <select
                value={form.timeToMarket}
                onChange={(e) => upd("timeToMarket", e.target.value)}
              >
                <option value="">-- Select --</option>
                <option>&lt;30m</option>
                <option>30-60m</option>
                <option>1-2h</option>
              </select>
            </Field>
          </div>

          <Field label="18. Main goods sold (select all that apply)">
            <div className="checkbox-group">
              {[
                "Garden produce",
                "Fish",
                "Livestock",
                "Store Goods",
                "Handcrafts",
                "Cash crops",
              ].map((g) => (
                <label key={g} className="checkbox">
                  <input
                    type="checkbox"
                    checked={form.mainGoods.includes(g)}
                    onChange={() => toggleMulti("mainGoods", g)}
                  />{" "}
                  {g}
                </label>
              ))}
            </div>
          </Field>

          <Field label="24. Main challenges to economic activities (select all that apply)">
            <div className="checkbox-group">
              {[
                "Poor roads",
                "Transport costs",
                "Lack of buyers",
                "Lack of markets",
                "Security issues",
                "Storage",
                "Weather",
                "Capital",
                "Lack of banking & finance services",
              ].map((c) => (
                <label key={c} className="checkbox">
                  <input
                    type="checkbox"
                    checked={form.challenges.includes(c)}
                    onChange={() => toggleMulti("challenges", c)}
                  />{" "}
                  {c}
                </label>
              ))}
            </div>
          </Field>
          <Field label="24. Other challenge">
            <input
              value={form.otherChallenge}
              onChange={(e) => upd("otherChallenge", e.target.value)}
            />
          </Field>
        </section>

        {/* SECTION 6 */}
        <section id="sec-6" className="card">
          <h2>🏛️ Section 6: Community Services</h2>
          <div className="grid-2">
            <YesNo
              label="25. Ward Development Committee (WDC)"
              value={form.wdc}
              onChange={(v) => upd("wdc", v)}
            />
            <YesNo
              label="26. Village Planning Committee (VPC)"
              value={form.vpcCommittee}
              onChange={(v) => upd("vpcCommittee", v)}
            />
            <YesNo
              label="27. Churches"
              value={form.churches}
              onChange={(v) => upd("churches", v)}
            />
            <YesNo
              label="28. Women's Group"
              value={form.womensGroup}
              onChange={(v) => upd("womensGroup", v)}
            />
            <YesNo
              label="29. Youth Group"
              value={form.youthGroup}
              onChange={(v) => upd("youthGroup", v)}
            />
            <YesNo
              label="30. Community Police"
              value={form.communityPolice}
              onChange={(v) => upd("communityPolice", v)}
            />
            <YesNo
              label="31. Banking Agent or Banking Services"
              value={form.bankingAgent}
              onChange={(v) => upd("bankingAgent", v)}
            />
            <YesNo
              label="32. Internet Access"
              value={form.internet}
              onChange={(v) => upd("internet", v)}
            />
          </div>
        </section>

        {/* SECTION 7 */}
        <section id="sec-7" className="card">
          <h2>⚖️ Section 7: Social Issues & Development Priorities</h2>
          <YesNo
            label="33. Any serious law and order problems?"
            value={form.lawOrderProblems}
            onChange={(v) => upd("lawOrderProblems", v)}
          />
          {form.lawOrderProblems === "Yes" && (
            <div className="grid-3">
              {[0, 1, 2].map((i) => (
                <Field key={i} label={`Law & order issue ${i + 1}`}>
                  <input
                    value={form.lawOrderIssues[i]}
                    onChange={(e) =>
                      updArr("lawOrderIssues", i, e.target.value)
                    }
                  />
                </Field>
              ))}
            </div>
          )}

          <Field label="34. Top 5 Development Priorities (select up to 5)">
            <div className="checkbox-group">
              {[
                "Electricity",
                "Water",
                "Health",
                "Education",
                "Roads/Transport",
                "Jetty/Wharf/Transport",
                "Agriculture / Fishing /Livestock",
                "Markets",
              ].map((p) => (
                <label key={p} className="checkbox">
                  <input
                    type="checkbox"
                    checked={form.devPriorities.includes(p)}
                    disabled={
                      !form.devPriorities.includes(p) &&
                      form.devPriorities.length >= 5
                    }
                    onChange={() => toggleMulti("devPriorities", p)}
                  />{" "}
                  {p}
                </label>
              ))}
            </div>
          </Field>
          <Field label="34. Other priority">
            <input
              value={form.otherPriority}
              onChange={(e) => upd("otherPriority", e.target.value)}
            />
          </Field>

          <div className="grid-2">
            <Field label="35. Who mainly identifies these priorities?">
              <select
                value={form.prioritiesIdentifiedBy}
                onChange={(e) => upd("prioritiesIdentifiedBy", e.target.value)}
              >
                <option value="">-- Select --</option>
                <option>WDC</option>
                <option>VPC</option>
                <option>Village/Clan Leaders</option>
                <option>Village Meetings</option>
                <option>Other</option>
              </select>
            </Field>
            <Field label="36. Do general villagers have opportunity to provide/approve priorities?">
              <Radio
                name="villagersApprove"
                value={form.villagersApprove}
                options={["Yes", "No"]}
                onChange={(v) => upd("villagersApprove", v)}
              />
            </Field>
          </div>
        </section>

        {/* SECTION 8 */}
        <section id="sec-8" className="card">
          <h2>🤝 Section 8: Community Strength & Participation</h2>
          <YesNo
            label="37. Are women involved in community decision-making?"
            value={form.womenInvolved}
            onChange={(v) => upd("womenInvolved", v)}
          />
          {form.womenInvolved === "Yes" && (
            <Field label="Level of involvement">
              <Radio
                name="womenInvolvementLevel"
                value={form.womenInvolvementLevel}
                options={[
                  "Equal to men",
                  "Less than men",
                  "Very little compared to men",
                ]}
                onChange={(v) => upd("womenInvolvementLevel", v)}
              />
            </Field>
          )}

          <Field label="38. Cooperation between village leaders and community members">
            <Radio
              name="leaderCooperation"
              value={form.leaderCooperation}
              options={["Very Good", "Good", "Varies", "Poor"]}
              onChange={(v) => upd("leaderCooperation", v)}
            />
          </Field>

          <YesNo
            label="39. Any CBOs, FBOs, or NGOs currently operating here?"
            value={form.cboFboNgo}
            onChange={(v) => upd("cboFboNgo", v)}
          />
          {form.cboFboNgo === "Yes" && (
            <div className="grid-3">
              {[0, 1, 2].map((i) => (
                <Field
                  key={i}
                  label={`Organization ${i + 1} (name & main services)`}
                >
                  <input
                    value={form.ngoList[i]}
                    onChange={(e) => updArr("ngoList", i, e.target.value)}
                  />
                </Field>
              ))}
            </div>
          )}
        </section>

        <footer className="end">
          <p>✅ End of Survey • Data auto-saved locally in your browser.</p>
          <div
            style={{
              display: "flex",
              gap: "10px",
              justifyContent: "center",
              marginTop: "10px",
            }}
          >
            <button onClick={exportJSON} className="primary">
              💾 Export JSON
            </button>
            <button onClick={exportCSV} className="primary">
              📊 Export CSV
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}

/* ---------- Reusable Components ---------- */
function Field({ label, children }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
    </div>
  );
}
function ContactRow({ label, name, phone, onName, onPhone }) {
  return (
    <div className="contact-row">
      <strong>{label}</strong>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => onName(e.target.value)}
      />
      <input
        placeholder="Mobile"
        value={phone}
        onChange={(e) => onPhone(e.target.value)}
      />
    </div>
  );
}
function YesNo({ label, value, onChange }) {
  return (
    <Field label={label}>
      <Radio
        name={label}
        value={value}
        options={["Yes", "No"]}
        onChange={onChange}
      />
    </Field>
  );
}
function Radio({ name, value, options, onChange }) {
  return (
    <div className="radio-group">
      {options.map((o) => (
        <label key={o} className="radio">
          <input
            type="radio"
            name={name}
            checked={value === o}
            onChange={() => onChange(o)}
          />
          {o}
        </label>
      ))}
    </div>
  );
}
