// Legacy filename retained — this now wraps the Hostinger PHP REST API
// instead of writing directly to the database from the server.
import { Appointments } from "./api";

export type BookingInput = {
  service_type: "in_clinic" | "home_visit" | "online";
  condition?: string | null;
  symptoms?: string | null;
  preferred_date: string;
  preferred_time: string;
  full_name: string;
  phone: string;
  email: string;
  age?: number | null;
  gender?: "male" | "female" | "other" | null;
  city?: string | null;
  address?: string | null;
  previous_treatment?: boolean;
  referral_source?: string | null;
};

export async function createBooking(input: BookingInput) {
  return Appointments.create(input as unknown as Record<string, unknown>);
}
