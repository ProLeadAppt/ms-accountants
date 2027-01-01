import { firmAnswer, site } from "@/lib/site";

type Props = {
  className?: string;
};

/**
 * Short answer-first facts. The words match `firmAnswer`. Phone links use
 * the numbers already on the site. Existing claim sentences are not edited.
 */
export function FirmAnswer({ className }: Props) {
  const callLabel = `Call ${site.contact.phone}`;
  const beforeCall = firmAnswer.slice(0, firmAnswer.indexOf(callLabel));
  const afterPhone = firmAnswer.slice(firmAnswer.indexOf(callLabel) + callLabel.length);
  const mobileAt = afterPhone.indexOf(site.contact.mobile);
  const between = afterPhone.slice(0, mobileAt);
  const afterMobile = afterPhone.slice(mobileAt + site.contact.mobile.length);

  return (
    <p className={className}>
      {beforeCall}
      Call{" "}
      <a href={site.contact.phoneHref} className="underline decoration-current underline-offset-4">
        {site.contact.phone}
      </a>
      {between}
      <a href={site.contact.mobileHref} className="underline decoration-current underline-offset-4">
        {site.contact.mobile}
      </a>
      {afterMobile}
    </p>
  );
}
