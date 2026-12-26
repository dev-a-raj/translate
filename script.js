lucide.createIcons();
async function trans() {
  const to = document.getElementById("lang").value;
  const text = document.getElementById("in").value;
  const output= document.getElementById("res");
  if (!text) return;
  output.value = "Translating...";

  try {
    // 1. Try Google Translate first (accurate for single words & full sentences)
    const gUrl = [
      "https://",
      "translate.googleapis.",
      "com/translate_a/single",
    ].join("");
    const gParams = new URLSearchParams({
      client: "gtx",
      sl: "auto",
      tl: to,
      dt: "t",
      q: text,
    });

    const res = await fetch(gUrl + "?" + gParams.toString());
    if (!res.ok) throw new Error("Google rate limit");
    const data = await res.json();
    output.value = data[0].map((item) => item[0]).join("");
  } catch (err) {
    // 2. Fallback to MyMemory (prioritizing Machine Translation)
    console.log("Failed")
  }
}
