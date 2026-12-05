const AD_SCRIPT_BASE_URL = "https://bauval.org/22";

const createAdDocument = (adKey, width, height) => {
  const options = JSON.stringify({
    key: adKey,
    format: "iframe",
    height,
    width,
    params: {},
  });

  return `<!doctype html>
<html>
  <body style="margin:0;width:${width}px;height:${height}px;overflow:hidden">
    <script>window.atOptions = ${options};<\/script>
    <script data-cfasync="false" src="${AD_SCRIPT_BASE_URL}/${encodeURIComponent(adKey)}"><\/script>
  </body>
</html>`;
};

export default function AdsterraBanner({ adKey, width, height }) {
  return (
    <div
      className="mx-auto w-full overflow-x-auto border border-border rounded-lg bg-card"
      style={{ maxWidth: width }}
    >
      <iframe
        title={`Advertisement (${width} by ${height})`}
        srcDoc={createAdDocument(adKey, width, height)}
        width={width}
        height={height}
        sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
        className="mx-auto block border-0"
      />
    </div>
  );
}
