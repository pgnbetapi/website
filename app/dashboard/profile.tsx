import { useRef } from "react";
import { UserRound, ChevronDown, X } from "lucide-react";
import { tiers, type MemberSummary } from "./model";

export function Profile({ member }: { member: MemberSummary }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="flex items-center gap-2 hover:text-[#941937]"
        aria-label="Open profile"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <div className="avatar">
          <UserRound size={18} />
        </div>
        Profile
        <ChevronDown size={15} />
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="profile-title"
        className="m-auto w-[min(92vw,440px)] rounded-2xl bg-white text-left text-[#292529] shadow-xl backdrop:bg-black/40"
      >
        <div className="bg-[#75152c] p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-widest text-[#ffdc90]">
              Beta Pi Chapter
            </div>
            <button
              aria-label="Close profile"
              onClick={() => dialog.current?.close()}
              className="rounded p-1 hover:bg-white/15"
            >
              <X size={20} />
            </button>
          </div>
          <h3 id="profile-title" className="mt-3 font-serif text-3xl">
            {member.name ?? "Member profile"}
          </h3>
        </div>
        <div className="p-5 text-sm">
          <div className="rounded-xl bg-[#faf2ed] p-4">
            <div className="text-xs uppercase tracking-widest text-[#851b36]">
              Current tier
            </div>
            <h4 className="mt-1 text-lg font-semibold">{member.tier ?? "—"}</h4>
            {member.tier && <p>{tiers[member.tier]}</p>}
          </div>
          <details>
            <summary>
              View membership tiers <ChevronDown />
            </summary>
            <dl className="mb-4 space-y-3">
              {Object.entries(tiers)
                .filter(([tier]) => tier !== member.tier)
                .map(([tier, description]) => (
                  <div key={tier}>
                    <dt className="font-semibold">{tier}</dt>
                    <dd className="mt-1 font-normal text-stone-600">
                      {description}
                    </dd>
                  </div>
                ))}
            </dl>
          </details>
        </div>
      </dialog>
    </>
  );
}
