import { handleMarketing } from "../../api/marketing.js";
export default function marketing(request, context) {
  return handleMarketing(request, { ip: context.ip || "unknown" });
}
