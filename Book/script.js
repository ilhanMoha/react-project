function getBooks() {
  const faculty = document.getElementById("facultyInput").value.trim().toLowerCase();
  const result = document.getElementById("result");

  if (faculty === "") {
    result.textContent = "Please enter a faculty.";
    return;
  }

  const facultiesInfo = {
    "engineering": [
      "Engineering waa saynis iyo farsamo wax dhisid, naqshadeyn iyo xalinta dhibaatooyinka.",
      "Waxay door weyn ka ciyaartaa dhismaha waddooyinka, buundooyinka, iyo mashaariicda tamarta.",
      "Faa’iidada ugu weyn waa horumarinta tiknoolajiyada iyo kaabayaasha bulshada."
    ],
    "medicine": [
      "Medicine waa cilmiga caafimaadka iyo daaweynta cudurrada.",
      "Waxay badbaadisaa nolosha aadanaha iyadoo lagu daweeyo bukaannada.",
      "Faa’iidadeeda ugu weyn waa caafimaad iyo daryeel bulsho."
    ],
    "business": [
      "Business waa maaraynta dhaqaalaha, suuqgeynta, iyo ganacsiga.",
      "Waxay abuurtay shaqooyin iyo fursado maalgashi.",
      "Faa’iidada waa kobcinta dhaqaalaha iyo nolol maalmeedka bulshada."
    ],
    "law": [
      "Law waa nidaamka sharciyada iyo cadaaladda.",
      "Waxay ilaalisaa xuquuqda dadka iyo kala dambeynta bulshada.",
      "Faa’iidada waa xaqsoor iyo xasilooni bulsho."
    ],
    "computer science": [
      "Computer Science waa barashada kombuyuutarada iyo software-ka.",
      "Waxay horumarisay tiknoolajiyada casriga ah sida AI iyo Internet-ka.",
      "Faa’iidada waa xalinta dhibaatooyinka casriga ah iyo fududeynta nolosha."
    ],
    "education": [
      "Education waa baridda iyo waxbarashada jiilasha cusub.",
      "Waxay dhistaa aqoonta, xirfadaha, iyo hogaaminta mustaqbalka.",
      "Faa’iidada waa bulsho aqoon leh oo horumar sameyn karta."
    ],
    "agriculture": [
      "Agriculture waa beeraha iyo xoolaha dhaqashada.",
      "Waxay soo saartaa cunto iyo alaabooyin dabiici ah.",
      "Faa’iidada waa nolosha dadka iyo dhaqaalaha dalalka."
    ],
    "economics": [
      "Economics waa barashada dhaqaalaha, suuqa, iyo maaliyadda.",
      "Waxay caawisaa fahamka sida kheyraadka loo isticmaalo.",
      "Faa’iidada waa horumarinta qorshayaasha dhaqaale ee bulshooyinka."
    ],
    "architecture": [
      "Architecture waa naqshadeynta dhismayaasha iyo magaalooyinka.",
      "Waxay isku darsataa farshaxan iyo farsamo.",
      "Faa’iidada waa qurxinta deegaanka iyo fududeynta nolosha."
    ],
    "political science": [
      "Political Science waa barashada siyaasadda iyo maamulka dowladnimada.",
      "Waxay falanqeysaa awoodda, siyaasadaha, iyo xiriirka caalamiga ah.",
      "Faa’iidada waa hoggaan wanaagsan iyo nabad ku wada noolaansho."
    ]
  };

  facultiesInfo

  const selectedInfo = facultiesInfo[faculty];
  if (selectedInfo) {
    result.innerHTML = `
      <strong>About ${capitalize(faculty)}:</strong>
      <ul>
        ${selectedInfo.map(point => `<li>✔️ ${point}</li>`).join("")}
      </ul>
    `;
  } else {
    result.textContent = `No information found for ${faculty}.`;
  }
}

const cards = document.querySelectorAll(".card");
const facultyInput = document.getElementById("facultyInput");

cards.forEach(card => {
  card.addEventListener("click", () => {
    const facultyName = card.textContent.trim();
    facultyInput.value = facultyName;
    document.getElementById("result").textContent = "";
  });
});

function capitalize(str) {
  return str.replace(/\b\w/g, char => char.toUpperCase());
}
