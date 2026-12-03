import { useState, useEffect } from "react";

const INITIAL_STATE = {
  // Header
  villageName: "",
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

  // Section 2 - Education access table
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

  // Section 3 - Health access table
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
  vpc: "",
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
  const [savedMsg, setSavedMsg] = useState("");

  // Auto-save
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
    // Flatten form data for CSV
    const flatData = {
      // Header
      villageName: form.villageName,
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

      // Section 1
      population: form.population,
      households: form.households,
      employedCount: form.employedCount,

      // Section 2 - Education (flatten tables)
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

      // Section 3 - Health (flatten tables)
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

      // Section 4
      accessibility: form.accessibility,
      lightSource: form.lightSource,
      electricityOwner: form.electricityOwner,
      mobileCoverage: form.mobileCoverage,

      // Section 5
      mainMarket: form.mainMarket,
      mainGoods: form.mainGoods.join("; "),
      marketFrequency: form.marketFrequency,
      sellersCount: form.sellersCount,
      avgIncome: form.avgIncome,
      travelModeMarket: form.travelModeMarket,
      timeToMarket: form.timeToMarket,
      challenges: form.challenges.join("; "),
      otherChallenge: form.otherChallenge,

      // Section 6
      wdc: form.wdc,
      vpc: form.vpc,
      churches: form.churches,
      womensGroup: form.womensGroup,
      youthGroup: form.youthGroup,
      communityPolice: form.communityPolice,
      bankingAgent: form.bankingAgent,
      internet: form.internet,

      // Section 7
      lawOrderProblems: form.lawOrderProblems,
      lawOrderIssue1: form.lawOrderIssues[0],
      lawOrderIssue2: form.lawOrderIssues[1],
      lawOrderIssue3: form.lawOrderIssues[2],
      devPriorities: form.devPriorities.join("; "),
      otherPriority: form.otherPriority,
      prioritiesIdentifiedBy: form.prioritiesIdentifiedBy,
      villagersApprove: form.villagersApprove,

      // Section 8
      womenInvolved: form.womenInvolved,
      womenInvolvementLevel: form.womenInvolvementLevel,
      leaderCooperation: form.leaderCooperation,
      cboFboNgo: form.cboFboNgo,
      ngo1: form.ngoList[0],
      ngo2: form.ngoList[1],
      ngo3: form.ngoList[2],

      // Metadata
      exportDate: new Date().toISOString(),
    };

    // Convert to CSV
    const headers = Object.keys(flatData);
    const values = headers.map((h) => {
      let val = flatData[h];
      // Escape quotes and wrap in quotes if contains comma, quote, or newline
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

    // Add UTF-8 BOM for Excel compatibility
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

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <h1>🏘️ Village Socioeconomic Assessment Survey</h1>
          <span className="subtitle">
            CMCA Trust • Field Data Collection Tool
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
            <Field label="Village Name">
              <input
                value={form.villageName}
                onChange={(e) => upd("villageName", e.target.value)}
              />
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
              value={form.vpc}
              onChange={(v) => upd("vpc", v)}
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
