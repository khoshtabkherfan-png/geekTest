import type { RoleItem } from "./types";

type RolePreviewProps = {
  role: RoleItem;
};

export const RolePreview = ({ role }: RolePreviewProps) => {
  return (
    <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[280px] lg:max-w-[300px]">
      {/* soft glow behind phone */}
    
        {/* screen */}
        <div className="h-[80%] overflow-hidden rounded-[1.55rem] bg-white sm:rounded-[1.7rem]">
          <img
            key={role.id}
            src={role.image}
            loading="lazy"
            decoding="async"
            className=" w-full object-cover object-top"
          />
        </div>
      </div>
  );
};
