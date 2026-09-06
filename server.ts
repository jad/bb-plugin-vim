import type { BbPluginApi } from "@get-bb/plugin-sdk";

export default function plugin(bb: BbPluginApi) {
  const settings = bb.settings.define({
    showModeIndicator: {
      type: "boolean",
      label:
        'Show Vim mode indicator. "I" for Insert, "N" for Normal, "V" for Visual, and "L" for Visual Line.',
      default: true,
    },
  });

  bb.http.route("GET", "/settings", async (context) =>
    context.json(await settings.get()),
  );

  bb.log.info("loaded");
}
