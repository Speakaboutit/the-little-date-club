const SUPABASE_URL = "https://jomgzetukylqskewwqsx.supabase.co";
const SUPABASE_KEY = "sb_publishable_mD5hq14t1Mmlk4bj-W9xUg_G_N1nVP5";
const GIRLFRIEND_PHONE = "917698414188"

const client = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const $ = (id) => document.getElementById(id);

$("signIn").addEventListener("click", async () => {
  const status = $("status");
  status.textContent = "Signing in...";

  const { error } = await client.auth.signInWithPassword({
    email: $("email").value.trim(),
    password: $("password").value
  });

  if (error) {
    status.textContent = error.message;
    return;
  }

  await loadRequests();
});

async function loadRequests() {
  $("login").classList.add("hidden");
  $("requests").classList.remove("hidden");

  const { data, error } = await client
    .from("date_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    $("requests").textContent = "Error loading requests: " + error.message;
    return;
  }

  if (!data || data.length === 0) {
    $("requests").textContent = "No date requests yet.";
    return;
  }

  $("requests").innerHTML = data.map((r) => `
    <article class="summary">
      <b>${new Date(r.created_at).toLocaleString()}</b>
      <p><b>Date:</b> ${r.custom_date || r.date_choice || "Not selected"}</p>
      <p><b>Plan:</b> ${(r.plan || []).join(", ") || "—"}</p>
      <p><b>Bring:</b> ${(r.bring || []).join(", ") || "—"}</p>
      <p><b>Then:</b> ${(r.then_options || []).join(", ") || "—"}</p>
      <p><b>Note:</b> ${r.note || "—"}</p>

      <label class="field-label">Your response</label>
      <select class="field" id="reply-${r.id}">
        <option value="">Choose response</option>
        <option value="accepted">YES, IT'S A DATE ❤️</option>
        <option value="declined">NOT THIS TIME 🥺</option>
        <option value="pending">LET'S RESCHEDULE 🌷</option>
      </select>

      <input class="field" id="custom-${r.id}"
        placeholder="Optional custom message">

      <button class="btn primary"
        onclick="respond('${r.id}')">Save response</button>

      <p id="result-${r.id}" class="fine"></p>
    </article>
  `).join("");
}

window.respond = async (id) => {
  const response = $(`reply-${id}`).value;
  const custom = $(`custom-${id}`).value.trim();

  if (!response && !custom) {
    alert("Choose a response or write a message.");
    return;
  }

  const messages = {
    accepted: "YES, IT'S A DATE ❤️",
    declined: "NOT THIS TIME 🥺",
    pending: "LET'S RESCHEDULE 🌷"
  };

  const finalMessage = custom || messages[response];

  const { error } = await client
    .from("date_requests")
    .update({
      response: finalMessage,
      status: response || "pending"
    })
    .eq("id", id);

  if (error) {
    $(`result-${id}`).textContent = "Error: " + error.message;
    return;
  }

  $(`result-${id}`).textContent = "Response saved! Opening WhatsApp...";

  const whatsappMessage =
    `Hey Rose! 🌷\n\nI have a response to your date request:\n\n${finalMessage}\n\n❤️ The Little Date Club`;

  const whatsappURL =
    `https://wa.me/${GIRLFRIEND_PHONE}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank");
};