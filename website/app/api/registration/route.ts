import { serverSupabase } from "../../../lib/admin-server";

const choices = [
  ["Gender", "Male", "Female"],
  ["Primary fitness goal", "Weight loss / Fat loss", "Muscle building", "Strength improvement", "General fitness & wellness"],
  ["Current fitness level", "Beginner", "Intermediate", "Advanced"],
  ["Food preference", "Vegetarian", "Non-vegetarian", "Eggetarian", "Vegan", "Other"],
];

const stepFields = {
  "1": ["Full name", "Date of birth", "Gender", "Height", "Weight (kg)", "Phone number", "Email address"],
  "2": ["Primary fitness goal", "Current fitness level", "Food preference"],
  "3": ["Additional notes", "Fitness contact consent"],
} as const;

export async function POST(request: Request) {
  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 16000) {
      return Response.json({ message: "Registration request is too large." }, { status: 413 });
    }
    body = JSON.parse(raw);
  } catch {
    return Response.json({ message: "Invalid registration request." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ message: "Invalid registration request." }, { status: 400 });
  }

  const input = body as Record<string, unknown>;
  const errors: Record<string, string> = {};
  const read = (key: string) => typeof input[key] === "string" ? input[key].trim() : "";
  const name = read("Full name");
  const email = read("Email address").toLowerCase();
  const localPhone = read("Phone number").replace(/[\s()-]/g, "").replace(/^\+91/, "");
  const phone = "+91" + localPhone;
  const birthDate = read("Date of birth");
  const [year, month, day] = birthDate.split("-").map(Number);
  const birth = new Date(Date.UTC(year, month - 1, day));
  const today = new Date();
  const [currentYear, currentMonth, currentDay] = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(today).split("-").map(Number);
  let age = currentYear - year;
  if (month > currentMonth || (month === currentMonth && day > currentDay)) age--;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate) ||
      birth.getUTCFullYear() !== year || birth.getUTCMonth() + 1 !== month || birth.getUTCDate() !== day ||
      age < 0 || age > 120) {
    errors["Date of birth"] = "Please select a valid date of birth.";
  } else if (age < 18) {
    errors["Date of birth"] = "You must be at least 18 to register.";
  }

  const inches = Number(read("Height"));
  const height = Math.round(inches * 254) / 100;
  if (!Number.isInteger(inches) || inches < 24 || inches > 84) {
    errors.Height = "Please select your height.";
  }
  const rawWeight = read("Weight (kg)");
  const weight = Number(rawWeight);
  if (!/^\d+(\.\d{1,2})?$/.test(rawWeight) || weight < 10 || weight > 750) {
    errors["Weight (kg)"] = rawWeight ? "Enter a weight from 10 to 750 kg." : "Please enter your weight in kg.";
  }
  const notes = read("Additional notes");
  if (name.length < 2 || name.length > 100) errors["Full name"] = name ? "Enter a name between 2 and 100 characters." : "Please enter your name.";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors["Email address"] = email ? "Enter a valid email address." : "Please enter your email address.";
  if (!/^[6-9]\d{9}$/.test(localPhone)) errors["Phone number"] = localPhone ? "Enter a valid 10-digit Indian mobile number." : "Please enter your mobile number.";
  for (const [key, ...options] of choices) {
    if (!options.includes(read(key))) errors[key] = `Please select your ${key.toLowerCase()}.`;
  }
  if (notes.length > 2000 || (input["Additional notes"] !== undefined && typeof input["Additional notes"] !== "string")) {
    errors["Additional notes"] = "Enter up to 2,000 characters.";
  }
  if (input["Fitness contact consent"] !== true) errors["Fitness contact consent"] = "Please confirm your consent.";

  const step = new URL(request.url).searchParams.get("validateStep");
  if (step !== null) {
    if (step !== "1" && step !== "2" && step !== "3") {
      return Response.json({ message: "Invalid registration step." }, { status: 400 });
    }
    const stepErrors = Object.fromEntries(
      stepFields[step].filter(field => errors[field]).map(field => [field, errors[field]])
    );
    if (Object.keys(stepErrors).length) return Response.json({ errors: stepErrors }, { status: 422 });
    return Response.json({ valid: true });
  }

  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });

  try {
    const { error } = await serverSupabase().from("website_fitness_registrations").insert({
      full_name: name, age, gender: read("Gender") === "Male" ? "Man" : "Woman", height_cm: height, weight_kg: weight,
      phone, email, fitness_goal: read("Primary fitness goal"),
      fitness_level: read("Current fitness level"), food_preference: read("Food preference"),
      notes: notes || null, consent: true,
    });
    if (!error) return Response.json({ message: "Your fitness request has been received." }, { status: 201 });
    console.error("Website registration insert failed", error.code);
  } catch {
    console.error("Website registration database is unavailable");
  }
  return Response.json({ message: "We couldn’t save your request. Please try again later." }, { status: 503 });
}
