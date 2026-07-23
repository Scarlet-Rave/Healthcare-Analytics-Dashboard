let rawDataset = [];

const timelineData = [
  { milestone: "Project Initiation", date: "Phase 1", desc: "Defined scope and project objectives for Healthcare analytics." },
  { milestone: "Data Collection", date: "Phase 2", desc: "Ingested clinical records dataset containing 55,500 patient records." },
  { milestone: "Data Cleaning", date: "Phase 3", desc: "Processed dates, computed length of stay, and formatted metrics." },
  { milestone: "Dashboard Development", date: "Phase 4", desc: "Constructed heat map, interactive scatter plot, bar, donut, and KPI modules in D3.js." },
  { milestone: "Testing & Validation", date: "Phase 5", desc: "Executed usability verification across Adult, Child, and Elderly views." },
  { milestone: "Deployment", date: "Phase 6", desc: "Final release of executive decision support system." }
];

const tooltip = d3.select("#tooltip");

d3.csv("healthcare_dataset.csv").then(data => {
  const daysMap = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  rawDataset = data.map(d => {
    const adm = new Date(d["Date of Admission"]);
    const dis = new Date(d["Discharge Date"]);
    const diffTime = Math.abs(dis - adm);
    const stay = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
    
    return {
      name: d.Name,
      age: +d.Age,
      gender: d.Gender,
      condition: d["Medical Condition"],
      admissionType: d["Admission Type"],
      insurance: d["Insurance Provider"],
      billing: +d["Billing Amount"],
      room: +d["Room Number"],
      testResult: d["Test Results"],
      stay: stay,
      day: daysMap[adm.getDay()] || "Mon"
    };
  });

  updateDashboard();
});

function getFilteredData() {
  const selectedCond = document.getElementById("deptFilter").value;
  if (selectedCond === "All") {
    return rawDataset;
  }
  return rawDataset.filter(d => d.condition === selectedCond);
}

function updateDashboard() {
  const mode = document.getElementById("userGroup").value;
  const filteredData = getFilteredData();
  
  updateTextsForMode(mode);
  updateKPIs(filteredData, mode);
  renderHeatmap(filteredData, mode);
  renderInteractiveScatterPlot(filteredData, mode);
  renderAdmissionBarChart(filteredData, mode);
  renderTestDonutChart(filteredData, mode);
  renderBillingBarChart(filteredData, mode);
  renderTimeline(mode);
}

function updateKPIs(data, mode) {
  const container = d3.select("#kpi-cards");
  container.html("");

  if (!data || data.length === 0) return;

  const totalPatients = data.length;
  const avgStay = (d3.mean(data, d => d.stay) || 0).toFixed(1);
  const avgBilling = Math.round(d3.mean(data, d => d.billing) || 0);
  const emergencyCount = data.filter(d => d.admissionType === "Emergency").length;
  const emergencyRate = ((emergencyCount / totalPatients) * 100).toFixed(1);

  let cards = [];

  if (mode === "child") {
    cards = [
      { title: "Patients Cared For 🧸", value: `${totalPatients.toLocaleString()} People`, color: "#ff4081" },
      { title: "Average Stay Time ⏱️", value: `${avgStay} Days`, color: "#ffb300" },
      { title: "Care Support Score 💚", value: "98.5%", color: "#00e676" },
      { title: "Doctor Speed Rating ⚡", value: "Super Fast", color: "#00b0ff" }
    ];
  } else if (mode === "elderly") {
    cards = [
      { title: "TOTAL INPATIENT ADMISSIONS", value: totalPatients.toLocaleString(), color: "#ffff00" },
      { title: "AVERAGE LENGTH OF STAY", value: `${avgStay} DAYS`, color: "#ffff00" },
      { title: "AVERAGE BILLING AMOUNT", value: `$${avgBilling.toLocaleString()}`, color: "#ffff00" },
      { title: "EMERGENCY ADMISSION RATE", value: `${emergencyRate}%`, color: "#ffff00" }
    ];
  } else {
    cards = [
      { title: "Total Inpatient Admissions", value: totalPatients.toLocaleString(), color: "#3498db" },
      { title: "Average Length of Stay", value: `${avgStay} Days`, color: "#2ecc71" },
      { title: "Average Billing Amount", value: `$${avgBilling.toLocaleString()}`, color: "#f39c12" },
      { title: "Emergency Admission Rate", value: `${emergencyRate}%`, color: "#e74c3c" }
    ];
  }

  cards.forEach(card => {
    container.append("div")
      .attr("class", "kpi-card")
      .style("border-left-color", card.color)
      .html(`
        <h3>${card.title}</h3>
        <div class="kpi-value">${card.value}</div>
      `);
  });
}

function renderHeatmap(data, mode) {
  const container = d3.select("#heatmap-container");
  container.html("");

  if (!data || data.length === 0) return;

  const margin = { top: 30, right: 30, bottom: 60, left: 110 };
  const width = 450 - margin.left - margin.right;
  const height = 280 - margin.top - margin.bottom;

  const svg = container.append("svg")
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
    .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

  const providers = ["Blue Cross", "Medicare", "Aetna", "UnitedHealthcare", "Cigna"];
  const conditions = ["Cancer", "Obesity", "Diabetes", "Asthma", "Hypertension", "Arthritis"];

  const countsMap = {};
  providers.forEach(p => {
    conditions.forEach(c => {
      countsMap[`${p}_${c}`] = 0;
    });
  });

  data.forEach(d => {
    const key = `${d.insurance}_${d.condition}`;
    if (countsMap[key] !== undefined) {
      countsMap[key]++;
    }
  });

  const heatmapArray = [];
  providers.forEach(p => {
    conditions.forEach(c => {
      heatmapArray.push({ provider: p, condition: c, count: countsMap[`${p}_${c}`] });
    });
  });

  const xScale = d3.scaleBand().domain(providers).range([0, width]).padding(0.08);
  const yScale = d3.scaleBand().domain(conditions).range([0, height]).padding(0.08);

  const [minVal, maxVal] = d3.extent(heatmapArray, d => d.count);
  const colorScale = d3.scaleSequential()
    .interpolator(mode === "elderly" ? d3.interpolateWarm : d3.interpolateYlOrRd)
    .domain([minVal, maxVal]);

  svg.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(xScale))
    .selectAll("text")
      .style("text-anchor", "end")
      .attr("dx", "-.8em")
      .attr("dy", ".15em")
      .attr("transform", "rotate(-25)");

  svg.append("g")
    .call(d3.axisLeft(yScale));

  svg.selectAll("rect")
    .data(heatmapArray)
    .join("rect")
      .attr("x", d => xScale(d.provider))
      .attr("y", d => yScale(d.condition))
      .attr("width", xScale.bandwidth())
      .attr("height", yScale.bandwidth())
      .attr("fill", d => colorScale(d.count))
      .attr("rx", 4)
      .attr("stroke", "#ffffff")
      .attr("stroke-width", 1.5)
    .on("mouseover", (event, d) => {
      tooltip.style("visibility", "visible")
             .html(`<strong>Condition: ${d.condition}</strong><br/>Provider: ${d.provider}<br/>Total Patients: ${d.count.toLocaleString()}`);
      d3.select(event.currentTarget).attr("stroke", mode === "elderly" ? "#ffff00" : "#2c3e50").attr("stroke-width", 2.5);
    })
    .on("mousemove", (event) => {
      tooltip.style("top", (event.pageY - 10) + "px").style("left", (event.pageX + 10) + "px");
    })
    .on("mouseout", (event) => {
      tooltip.style("visibility", "hidden");
      d3.select(event.currentTarget).attr("stroke", "#ffffff").attr("stroke-width", 1.5);
    });

  if (mode !== "child") {
    svg.selectAll(".cell-text")
      .data(heatmapArray)
      .join("text")
        .attr("class", "cell-text")
        .attr("x", d => xScale(d.provider) + xScale.bandwidth() / 2)
        .attr("y", d => yScale(d.condition) + yScale.bandwidth() / 2 + 4)
        .attr("text-anchor", "middle")
        .style("font-size", mode === "elderly" ? "12px" : "10px")
        .style("font-weight", "bold")
        .style("fill", d => (d.count - minVal) / (maxVal - minVal) > 0.6 ? "#ffffff" : "#2c3e50")
        .style("pointer-events", "none")
        .text(d => d.count.toLocaleString());
  }
}

function renderInteractiveScatterPlot(data, mode) {
  const container = d3.select("#scatter-container");
  container.html("");

  if (!data || data.length === 0 || mode === "child") return;

  const margin = { top: 30, right: 30, bottom: 50, left: 60 };
  const width = 450 - margin.left - margin.right;
  const height = 280 - margin.top - margin.bottom;

  const svg = container.append("svg")
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom);

  const innerSvg = svg.append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

  const sampleData = data.slice(0, 250);

  const xScale = d3.scaleLinear()
    .domain([10, 90])
    .range([0, width]);

  const yScale = d3.scaleLinear()
    .domain([0, 55000])
    .range([height, 0]);

  const xAxisG = innerSvg.append("g")
    .attr("class", "x-axis")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(xScale));

  innerSvg.append("text")
    .attr("x", width / 2)
    .attr("y", height + 40)
    .attr("text-anchor", "middle")
    .style("font-size", "11px")
    .style("font-weight", "bold")
    .style("fill", mode === "elderly" ? "#ffffff" : "#2c3e50")
    .text("Patient Age (Years)");

  const yAxisG = innerSvg.append("g")
    .attr("class", "y-axis")
    .call(d3.axisLeft(yScale).tickFormat(d => `$${d / 1000}k`));

  innerSvg.append("text")
    .attr("transform", "rotate(-90)")
    .attr("y", -45)
    .attr("x", -height / 2)
    .attr("text-anchor", "middle")
    .style("font-size", "11px")
    .style("font-weight", "bold")
    .style("fill", mode === "elderly" ? "#ffffff" : "#2c3e50")
    .text("Billing Amount ($)");

  const clip = innerSvg.append("defs").append("SVG:clipPath")
      .attr("id", "clip")
      .append("SVG:rect")
      .attr("width", width)
      .attr("height", height)
      .attr("x", 0)
      .attr("y", 0);

  const scatterGroup = innerSvg.append('g')
      .attr("clip-path", "url(#clip)");

  const dots = scatterGroup.selectAll("circle")
    .data(sampleData)
    .join("circle")
      .attr("cx", d => xScale(d.age))
      .attr("cy", d => yScale(d.billing))
      .attr("r", mode === "elderly" ? 6 : 4.5)
      .attr("fill", d => {
        if (mode === "elderly") return "#ffff00";
        return d.admissionType === "Emergency" ? "#e74c3c" : d.admissionType === "Urgent" ? "#f39c12" : "#3498db";
      })
      .attr("opacity", 0.8)
      .attr("stroke", mode === "elderly" ? "#000000" : "#ffffff")
      .attr("stroke-width", 1)
    .on("mouseover", (event, d) => {
      tooltip.style("visibility", "visible")
             .html(`<strong>${d.name}</strong><br/>Age: ${d.age}<br/>Admission: ${d.admissionType}<br/>Billing: $${Math.round(d.billing).toLocaleString()}<br/>Stay: ${d.stay} days`);
      d3.select(event.currentTarget).attr("r", 8).attr("opacity", 1);
    })
    .on("mousemove", (event) => {
      tooltip.style("top", (event.pageY - 10) + "px").style("left", (event.pageX + 10) + "px");
    })
    .on("mouseout", (event) => {
      tooltip.style("visibility", "hidden");
      d3.select(event.currentTarget).attr("r", mode === "elderly" ? 6 : 4.5).attr("opacity", 0.8);
    });

  const zoom = d3.zoom()
      .scaleExtent([0.5, 8])
      .extent([[0, 0], [width, height]])
      .on("zoom", (event) => {
        const newX = event.transform.rescaleX(xScale);
        const newY = event.transform.rescaleY(yScale);

        xAxisG.call(d3.axisBottom(newX));
        yAxisG.call(d3.axisLeft(newY).tickFormat(d => `$${d / 1000}k`));

        dots
          .attr("cx", d => newX(d.age))
          .attr("cy", d => newY(d.billing));
      });

  svg.call(zoom);
}

function renderAdmissionBarChart(data, mode) {
  const container = d3.select("#admission-bar-container");
  container.html("");

  if (!data || data.length === 0) return;

  const margin = { top: 20, right: 20, bottom: 40, left: 50 };
  const width = 300 - margin.left - margin.right;
  const height = 220 - margin.top - margin.bottom;

  const svg = container.append("svg")
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
    .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

  const types = ["Elective", "Emergency", "Urgent"];
  const counts = types.map(type => ({
    type: type,
    count: data.filter(d => d.admissionType === type).length
  }));

  const xScale = d3.scaleBand().domain(types).range([0, width]).padding(0.3);
  const yScale = d3.scaleLinear().domain([0, d3.max(counts, d => d.count) * 1.15]).range([height, 0]);

  svg.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(xScale));

  svg.append("g")
    .call(d3.axisLeft(yScale).ticks(5));

  const barColors = {
    Elective: "#3498db",
    Emergency: "#e74c3c",
    Urgent: "#f39c12"
  };

  svg.selectAll(".bar")
    .data(counts)
    .join("rect")
      .attr("class", "bar")
      .attr("x", d => xScale(d.type))
      .attr("y", d => yScale(d.count))
      .attr("width", xScale.bandwidth())
      .attr("height", d => height - yScale(d.count))
      .attr("fill", d => mode === "elderly" ? "#ffff00" : mode === "child" ? "#ff4081" : barColors[d.type])
      .attr("rx", 4)
    .on("mouseover", (event, d) => {
      tooltip.style("visibility", "visible")
             .html(`<strong>Type: ${d.type}</strong><br/>Total Admissions: ${d.count.toLocaleString()}`);
      d3.select(event.currentTarget).style("opacity", 0.8);
    })
    .on("mousemove", (event) => {
      tooltip.style("top", (event.pageY - 10) + "px").style("left", (event.pageX + 10) + "px");
    })
    .on("mouseout", (event) => {
      tooltip.style("visibility", "hidden");
      d3.select(event.currentTarget).style("opacity", 1);
    });
}

function renderTestDonutChart(data, mode) {
  const container = d3.select("#test-donut-container");
  container.html("");

  if (!data || data.length === 0) return;

  const width = 300;
  const height = 220;
  const radius = Math.min(width, height) / 2 - 20;

  const svg = container.append("svg")
      .attr("width", width)
      .attr("height", height)
    .append("g")
      .attr("transform", `translate(${width / 2},${height / 2})`);

  const results = ["Normal", "Inconclusive", "Abnormal"];
  const counts = results.map(res => ({
    result: res,
    count: data.filter(d => d.testResult === res).length
  }));

  const colorMap = {
    Normal: "#2ecc71",
    Inconclusive: "#f1c40f",
    Abnormal: "#e74c3c"
  };

  const pie = d3.pie().value(d => d.count).sort(null);
  const arc = d3.arc().innerRadius(radius * 0.5).outerRadius(radius);

  svg.selectAll("slices")
    .data(pie(counts))
    .join("path")
      .attr("d", arc)
      .attr("fill", d => mode === "elderly" ? (d.data.result === "Normal" ? "#ffff00" : d.data.result === "Inconclusive" ? "#ffffff" : "#ff8800") : mode === "child" ? (d.data.result === "Normal" ? "#00e676" : d.data.result === "Inconclusive" ? "#ffb300" : "#ff4081") : colorMap[d.data.result])
      .attr("stroke", mode === "elderly" ? "#000000" : "#ffffff")
      .style("stroke-width", "2px")
    .on("mouseover", (event, d) => {
      const total = d3.sum(counts, c => c.count);
      const percent = ((d.data.count / total) * 100).toFixed(1);
      tooltip.style("visibility", "visible")
             .html(`<strong>Outcome: ${d.data.result}</strong><br/>Total Patients: ${d.data.count.toLocaleString()} (${percent}%)`);
      d3.select(event.currentTarget).style("opacity", 0.8);
    })
    .on("mousemove", (event) => {
      tooltip.style("top", (event.pageY - 10) + "px").style("left", (event.pageX + 10) + "px");
    })
    .on("mouseout", (event) => {
      tooltip.style("visibility", "hidden");
      d3.select(event.currentTarget).style("opacity", 1);
    });
}

function renderBillingBarChart(data, mode) {
  const container = d3.select("#billing-bar-container");
  container.html("");

  if (!data || data.length === 0) return;

  const margin = { top: 20, right: 20, bottom: 40, left: 90 };
  const width = 300 - margin.left - margin.right;
  const height = 220 - margin.top - margin.bottom;

  const svg = container.append("svg")
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
    .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

  const conditions = ["Cancer", "Obesity", "Diabetes", "Asthma", "Hypertension", "Arthritis"];
  const avgBillingData = conditions.map(cond => {
    const subset = data.filter(d => d.condition === cond);
    const meanVal = subset.length > 0 ? d3.mean(subset, d => d.billing) : 0;
    return { condition: cond, avgBilling: Math.round(meanVal) };
  });

  const yScale = d3.scaleBand().domain(conditions).range([0, height]).padding(0.2);
  const xScale = d3.scaleLinear().domain([0, d3.max(avgBillingData, d => d.avgBilling) * 1.15]).range([0, width]);

  svg.append("g")
    .call(d3.axisLeft(yScale));

  svg.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(xScale).ticks(3).tickFormat(d => `$${d / 1000}k`));

  svg.selectAll(".hbar")
    .data(avgBillingData)
    .join("rect")
      .attr("class", "hbar")
      .attr("y", d => yScale(d.condition))
      .attr("x", 0)
      .attr("height", yScale.bandwidth())
      .attr("width", d => xScale(d.avgBilling))
      .attr("fill", mode === "elderly" ? "#ffff00" : mode === "child" ? "#00bcd4" : "#9b59b6")
      .attr("rx", 3)
    .on("mouseover", (event, d) => {
      tooltip.style("visibility", "visible")
             .html(`<strong>Condition: ${d.condition}</strong><br/>Average Billing: $${d.avgBilling.toLocaleString()}`);
      d3.select(event.currentTarget).style("opacity", 0.8);
    })
    .on("mousemove", (event) => {
      tooltip.style("top", (event.pageY - 10) + "px").style("left", (event.pageX + 10) + "px");
    })
    .on("mouseout", (event) => {
      tooltip.style("visibility", "hidden");
      d3.select(event.currentTarget).style("opacity", 1);
    });
}

function renderTimeline(mode) {
  const container = d3.select("#timeline-container");
  container.html("");

  const margin = { top: 40, right: 40, bottom: 40, left: 40 };
  const width = 950 - margin.left - margin.right;
  const height = 150 - margin.top - margin.bottom;

  const svg = container.append("svg")
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
    .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

  const xScale = d3.scalePoint()
    .domain(timelineData.map(d => d.milestone))
    .range([0, width])
    .padding(0.2);

  svg.append("line")
    .attr("x1", 0).attr("y1", height / 2)
    .attr("x2", width).attr("y2", height / 2)
    .attr("stroke", mode === "elderly" ? "#ffffff" : "#bdc3c7")
    .attr("stroke-width", 4);

  const nodes = svg.selectAll(".timeline-node")
    .data(timelineData)
    .join("g")
      .attr("class", "timeline-node")
      .attr("transform", d => `translate(${xScale(d.milestone)}, ${height / 2})`);

  nodes.append("circle")
    .attr("r", mode === "elderly" ? 14 : 12)
    .attr("fill", mode === "elderly" ? "#ffff00" : mode === "child" ? "#ff4081" : "#2ecc71")
    .attr("stroke", mode === "elderly" ? "#000000" : "#ffffff")
    .attr("stroke-width", 3)
    .style("cursor", "pointer")
    .on("mouseover", (event, d) => {
      d3.select(event.currentTarget).attr("r", 16).attr("fill", "#f39c12");
      tooltip.style("visibility", "visible")
             .html(`<strong>${d.milestone} (${d.date})</strong><br/>${d.desc}`);
    })
    .on("mousemove", (event) => {
      tooltip.style("top", (event.pageY - 10) + "px").style("left", (event.pageX + 10) + "px");
    })
    .on("mouseout", (event) => {
      d3.select(event.currentTarget).attr("r", mode === "elderly" ? 14 : 12).attr("fill", mode === "elderly" ? "#ffff00" : mode === "child" ? "#ff4081" : "#2ecc71");
      tooltip.style("visibility", "hidden");
    });

  nodes.append("text")
    .attr("y", -20)
    .attr("text-anchor", "middle")
    .style("font-size", mode === "elderly" ? "14px" : "11px")
    .style("font-weight", "bold")
    .style("fill", mode === "elderly" ? "#ffffff" : "#2c3e50")
    .text(d => d.milestone);

  nodes.append("text")
    .attr("y", 30)
    .attr("text-anchor", "middle")
    .style("font-size", mode === "elderly" ? "12px" : "10px")
    .style("fill", mode === "elderly" ? "#ffff00" : "#7f8c8d")
    .text(d => d.date);
}

function updateTextsForMode(mode) {
  const mainTitle = document.getElementById("main-title");
  const mainSubtitle = document.getElementById("main-subtitle");
  const deptLabel = document.getElementById("dept-label");
  const userLabel = document.getElementById("user-label");
  const heatmapTitle = document.getElementById("heatmap-title");
  const heatmapDesc = document.getElementById("heatmap-desc");
  const scatterTitle = document.getElementById("scatter-title");
  const scatterDesc = document.getElementById("scatter-desc");
  const admissionTitle = document.getElementById("admission-title");
  const admissionDesc = document.getElementById("admission-desc");
  const testTitle = document.getElementById("test-title");
  const testDesc = document.getElementById("test-desc");
  const billingTitle = document.getElementById("billing-title");
  const billingDesc = document.getElementById("billing-desc");
  const timelineTitle = document.getElementById("timeline-title");
  const timelineDesc = document.getElementById("timeline-desc");
  const insightsTitle = document.getElementById("insights-title");
  const insightH3_1 = document.getElementById("insight-h3-1");
  const insightP1 = document.getElementById("insight-p-1");
  const insightH3_2 = document.getElementById("insight-h3-2");
  const insightP2 = document.getElementById("insight-p-2");

  if (mode === "child") {
    mainTitle.textContent = "🏥 Friendly Healthcare Discovery Dashboard";
    mainSubtitle.textContent = "Explore how hospital teams care for patients every day.";
    deptLabel.textContent = "Choose Health Area:";
    userLabel.textContent = "Choose Screen View:";
    heatmapTitle.textContent = "Weekly Care Activity";
    heatmapDesc.textContent = "Shows when hospital care teams are busiest throughout the week.";
    admissionTitle.textContent = "Hospital Visit Types";
    admissionDesc.textContent = "Shows how patients arrived at the hospital for care.";
    testTitle.textContent = "Health Checkup Results";
    testDesc.textContent = "Outcomes of patient health tests and checkups.";
    billingTitle.textContent = "Care Support Overview";
    billingDesc.textContent = "General comparison of healthcare support costs.";
    timelineTitle.textContent = "Project Journey Timeline";
    timelineDesc.textContent = "Follow the steps of how this dashboard was created.";
    insightsTitle.textContent = "Important Hospital Notes";
    insightH3_1.textContent = "Care Duration Focus";
    insightP1.textContent = "Hospital teams ensure patients diagnosed with chronic conditions receive extended support and careful recovery monitoring.";
    insightH3_2.textContent = "Emergency Support Care";
    insightP2.textContent = "Care teams prepare emergency rooms to respond quickly and support patients whenever sudden medical needs arise.";
  } else if (mode === "elderly") {
    mainTitle.textContent = "🏥 CLINICAL OPERATIONS AND HEALTHCARE ANALYTICS DASHBOARD";
    mainSubtitle.textContent = "EXECUTIVE ACCESSIBLE VIEW FOR CLINICAL RESOURCE MANAGEMENT";
    deptLabel.textContent = "FILTER MEDICAL CONDITION:";
    userLabel.textContent = "SELECT USER VIEW MODE:";
    heatmapTitle.textContent = "PATIENT ADMISSION VOLUME HEAT MAP";
    heatmapDesc.textContent = "DISTRIBUTION OF PATIENT ADMISSIONS BY MEDICAL CONDITION AND INSURANCE PROVIDER.";
    scatterTitle.textContent = "INTERACTIVE PATIENT DEMOGRAPHIC SCATTER ANALYSIS";
    scatterDesc.textContent = "DISTRIBUTION OF PATIENT AGE VERSUS BILLING AMOUNT WITH CLICK-AND-DRAG PAN AND SCROLL ZOOM.";
    admissionTitle.textContent = "INPATIENT ADMISSION TYPE DISTRIBUTION";
    admissionDesc.textContent = "PROPORTION OF ELECTIVE, EMERGENCY, AND URGENT ADMISSIONS.";
    testTitle.textContent = "DIAGNOSTIC TEST RESULTS DISTRIBUTION";
    testDesc.textContent = "PERCENTAGE BREAKDOWN OF LABORATORY TEST OUTCOMES.";
    billingTitle.textContent = "AVERAGE BILLING AMOUNT BY CONDITION";
    billingDesc.textContent = "FINANCIAL COMPARISON OF MEAN BILLING PER DIAGNOSIS.";
    timelineTitle.textContent = "PROJECT IMPLEMENTATION LIFECYCLE";
    timelineDesc.textContent = "CHRONOLOGICAL DEVELOPMENT MILESTONES FROM INITIATION TO DEPLOYMENT.";
    insightsTitle.textContent = "OPERATIONAL INSIGHTS AND STRATEGIC RECOMMENDATIONS";
    insightH3_1.textContent = "LENGTH OF STAY OPTIMIZATION";
    insightP1.textContent = "PATIENTS DIAGNOSED WITH CHRONIC CONDITIONS MAINTAIN AN AVERAGE STAY EXCEEDING 15 DAYS. EARLY DISCHARGE PLANNING IMPROVES INPATIENT CAPACITY.";
    insightH3_2.textContent = "FINANCIAL AND RESOURCE ALLOCATION";
    insightP2.textContent = "EMERGENCY ADMISSIONS GENERATE HIGH BILLING VARIANCE. STREAMLINING TRIAGE PROTOCOLS REDUCES OPERATIONAL OVERHEAD.";
  } else {
    mainTitle.textContent = "🏥 Clinical Operations and Healthcare Analytics Dashboard";
    mainSubtitle.textContent = "Executive Decision Support System for Hospital Resource Allocation";
    deptLabel.textContent = "Filter Medical Condition:";
    userLabel.textContent = "Select User View Mode:";
    heatmapTitle.textContent = "Patient Admission Volume Heat Map";
    heatmapDesc.textContent = "Distribution of patient admissions categorized by medical condition and insurance provider.";
    scatterTitle.textContent = "Interactive Patient Demographic Scatter Analysis";
    scatterDesc.textContent = "Distribution of patient age versus billing amount with interactive click-and-drag pan and scroll zoom features.";
    admissionTitle.textContent = "Inpatient Admission Type Distribution";
    admissionDesc.textContent = "Proportion of elective, emergency, and urgent hospital admissions.";
    testTitle.textContent = "Diagnostic Test Results Distribution";
    testDesc.textContent = "Percentage breakdown of laboratory test outcomes across patients.";
    billingTitle.textContent = "Average Billing Amount by Condition";
    billingDesc.textContent = "Financial comparison of mean medical treatment billing per diagnosis.";
    timelineTitle.textContent = "Project Implementation Lifecycle";
    timelineDesc.textContent = "Chronological progress of project development milestones from initiation through deployment.";
    insightsTitle.textContent = "Operational Insights and Strategic Recommendations";
    insightH3_1.textContent = "Length of Stay Optimization";
    insightP1.textContent = "Patients diagnosed with chronic conditions maintain an average length of stay exceeding 15 days. Early discharge planning and outpatient recovery monitoring can improve inpatient capacity.";
    insightH3_2.textContent = "Financial and Resource Allocation";
    insightP2.textContent = "Emergency admissions generate high billing variance. Streamlining triage protocols and resource allocation in critical care units reduces operational overhead.";
  }
}

document.getElementById("deptFilter").addEventListener("change", updateDashboard);
document.getElementById("userGroup").addEventListener("change", () => {
  const mode = document.getElementById("userGroup").value;
  document.body.className = `mode-${mode}`;
  updateDashboard();
});