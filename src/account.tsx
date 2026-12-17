import { useRef, useState } from "react";
import { Avatar, Button } from "@studio/ui";
import { Camera } from "lucide-react";

type Profile = { first: string; last: string; email: string; photo: string };
const profileKey = "foundey-challenge-profile";
export const loadProfile = (): Profile =>
  JSON.parse(localStorage.getItem(profileKey) || "null") ?? {
    first: "Alex",
    last: "Morgan",
    email: "alex.morgan@example.com",
    photo: "",
  };
export function ProfileAvatar({
  profile,
  large = false,
}: {
  profile: Profile;
  large?: boolean;
}) {
  const name = profile.first + " " + profile.last;
  return profile.photo ? (
    <img
      className={"ui-avatar " + (large ? "large" : "medium")}
      src={profile.photo}
      alt={name}
    />
  ) : (
    <Avatar name={name} size={large ? "large" : "medium"} />
  );
}
export function Account({
  profile,
  onSave,
}: {
  profile: Profile;
  onSave: (p: Profile) => void;
}) {
  const [draft, set] = useState(profile),
    [message, say] = useState(""),
    [busy, loading] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  async function photo(blob?: File) {
    if (!blob) return;
    loading(true);
    say("");
    try {
      const img = await createImageBitmap(blob),
        side = Math.min(img.width, img.height),
        canvas = document.createElement("canvas");
      canvas.width = canvas.height = 256;
      canvas
        .getContext("2d")!
        .drawImage(
          img,
          (img.width - side) / 2,
          (img.height - side) / 2,
          side,
          side,
          0,
          0,
          256,
          256,
        );
      img.close();
      set((p) => ({ ...p, photo: canvas.toDataURL("image/webp", 0.9) }));
    } catch {
      say("Choose a readable image file.");
    } finally {
      loading(false);
    }
  }
  return (
    <section>
      <h2>Account</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const next = {
            ...draft,
            first: draft.first.trim(),
            last: draft.last.trim(),
          };
          if (!next.first || !next.last) {
            say("Enter a first and last name.");
            return;
          }
          try {
            localStorage.setItem(profileKey, JSON.stringify(next));
            set(next);
            onSave(next);
            say("Profile saved.");
          } catch {
            say("Unable to save on this device.");
          }
        }}
      >
        <div className="settingsProfile">
          <ProfileAvatar profile={draft} large />
          <Button
            disabled={busy}
            variant="secondary"
            onClick={() => file.current?.click()}
          >
            <Camera size={16} />
            Change photo
          </Button>
          <input
            ref={file}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              photo(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
        <div className="accountFields">
          {(
            [
              ["email", "Email"],
              ["first", "First name"],
              ["last", "Last name"],
            ] as const
          ).map(([key, title]) => (
            <label key={key}>
              {title}
              <input
                type={key === "email" ? "email" : "text"}
                required
                maxLength={key === "email" ? 254 : 60}
                value={draft[key]}
                onChange={(e) => {
                  set({ ...draft, [key]: e.target.value });
                  say("");
                }}
              />
            </label>
          ))}
        </div>
        <div className="accountSave">
          <Button
            type="submit"
            disabled={busy || JSON.stringify(profile) === JSON.stringify(draft)}
          >
            Save changes
          </Button>
          <small role="status">{message || "Saved on this device."}</small>
        </div>
      </form>
    </section>
  );
}
