const REPUTABLE_PROVIDERS = new Set(["gmail.com","googlemail.com","outlook.com","hotmail.com","live.com","msn.com","yahoo.com","ymail.com","icloud.com","me.com","mac.com","proton.me","protonmail.com","aol.com","gmx.com","zoho.com","fastmail.com","yandex.com","mail.com"]);
const DISPOSABLE_DOMAINS = new Set(["mailinator.com","tempmail.com","temp-mail.org","guerrillamail.com","guerrillamail.net","10minutemail.com","yopmail.com","throwaway.email","sharklasers.com","getnada.com","maildrop.cc","fakeinbox.com","dispostable.com","mailnesia.com","trashmail.com","mohmal.com","emailondeck.com","example.com","test.com","localhost","burnermail.io","tempinbox.com","mailcatch.com","inboxkitten.com","mintemail.com","mytemp.email","temporary-mail.net","fakemail.net","spamgourmet.com"]);
const VALID_TLDS = new Set(["com","net","org","io","co","us","uk","de","fr","ca","au","jp","cn","in","br","mx","es","it","nl","se","no","fi","dk","ch","at","be","nz","za","sg","hk","kr","tw","pl","ru","tr","ae","sa","eg","ng","ke","gh","info","biz","me","tv","cc","mobi","name","pro","edu","gov","mil","int","app","dev","tech","online","site","store","shop","business","company","email","group","solutions","services","global","world","today","life","live","network","systems","technology","agency","consulting","finance","capital","ventures","holdings","partners","international"]);
export function getEmailValidationError(email: string): string {
  const value = (email ?? "").trim().toLowerCase();
  if (!value) return "Email address is required.";
  const match = value.match(/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@([a-z0-9-]+(?:\.[a-z0-9-]+)+)$/);
  if (!match) return "Please enter a valid, non-disposable email address.";
  const domain = match[1];
  const tld = domain.split(".").pop() ?? "";
  if (DISPOSABLE_DOMAINS.has(domain)) return "Please enter a valid, non-disposable email address.";
  if (REPUTABLE_PROVIDERS.has(domain)) return "";
  if (!/^[a-z]{2,}$/.test(tld) || !VALID_TLDS.has(tld)) return "Please enter a valid, non-disposable email address.";
  return "";
}
