import { handleContact, type ContactEnv } from "../../src/lib/contact";

export function onRequestPost({
  request,
  env,
}: {
  request: Request;
  env: ContactEnv;
}) {
  return handleContact(request, env);
}
