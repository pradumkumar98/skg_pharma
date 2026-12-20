import { handleContact } from "@/lib/contact";

export function POST(request) {
  return handleContact(request, process.env);
}
