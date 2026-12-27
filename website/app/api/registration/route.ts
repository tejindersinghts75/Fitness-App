import { serverSupabase } from "../../../lib/admin-server";

const choices = [
  ["Gender", "Woman", "Man", "Non-binary", "Prefer not to say"],
  ["Primary fitness goal", "Weight loss / Fat loss", "Muscle building", "Strength improvement", "General fitness & wellness"],
  ["Current fitness level", "Beginner", "Intermediate", "Advanced"],
  ["Food preference", "Vegetarian", "Non-vegetarian", "Eggetarian", "Vegan", "Other"],
];

const stepFields = {
  "1": ["Full name", "Age", "Gender", "Height (cm)", "Weight (kg)", "Phone number", "Email address"],
  "2": ["Primary fitness goal", "Current fitness level", "Food preference"],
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
  const number = (key: string, min: number, max: number, integer = false) => {
    const raw = read(key);
    const value = Number(raw);
    if (!/^\d+(\.\d{1,2})?$/.test(raw) || value < min || value > max || (integer && !Number.isInteger(value))) {
      const unit = key === "Height (cm)" ? " cm" : key === "Weight (kg)" ? " kg" : "";
      errors[key] = !raw
        ? key === "Age" ? "Please enter your age." : `Please enter your ${key.toLowerCase()}.`
        : key === "Age" ? (value < min ? "You must be at least 18 to register." : "Enter your age as a whole number from 18 to 120.")
          : `Enter a value from ${min} to ${max}${unit}.`;
    }
    return value;
  };

  const name = read("Full name");
  const email = read("Email address").toLowerCase();
  const phone = read("Phone number").replace(/[\s()-]/g, "");
  const age = number("Age", 18, 120, true);
  const height = number("Height (cm)", 30, 300);
  const weight = number("Weight (kg)", 10, 750);
  const notes = read("Additional notes");
  if (name.length < 2 || name.length > 100) errors["Full name"] = name ? "Enter a name between 2 and 100 characters." : "Please enter your name.";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors["Email address"] = email ? "Enter a valid email address." : "Please enter your email address.";
  if (!/^\+?[1-9]\d{7,14}$/.test(phone)) errors["Phone number"] = phone ? "Enter a valid phone number." : "Please enter your mobile number.";
  for (const [key, ...options] of choices) {
    if (!options.includes(read(key))) errors[key] = `Please select your ${key.toLowerCase()}.`;
  }
  if (notes.length > 2000 || (input["Additional notes"] !== undefined && typeof input["Additional notes"] !== "string")) {
    errors["Additional notes"] = "Enter up to 2,000 characters.";
  }
  if (input["Fitness contact consent"] !== true) errors["Fitness contact consent"] = "Please confirm your consent.";

  const step = new URL(request.url).searchParams.get("validateStep");
  if (step !== null) {
    if (step !== "1" && step !== "2") {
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
      full_name: name, age, gender: read("Gender"), height_cm: height, weight_kg: weight,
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
