import { renderToStaticMarkup } from "react-dom/server";
import { SiteHeader } from "./site-header";

describe("SiteHeader", () => {
  it("renders WorkBot branding and navigation links", () => {
    const html = renderToStaticMarkup(<SiteHeader />);
    expect(html).toContain("WorkBot");
    expect(html).toContain('href="/"');
    expect(html).toContain('href="/settings"');
  });
});
