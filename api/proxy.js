module.exports = async (req, res) => {
  const upstream = "https://www.gitlink.org.cn/attachments/entries/get_file?download_url=https://www.gitlink.org.cn/api/cykj/cy/raw/api.json?ref=master";
  try {
    const r = await fetch(upstream, {
      headers: { "User-Agent": "Mozilla/5.0", Accept: "application/json" }
    });
    const text = await r.text();
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.status(r.ok ? 200 : r.status).send(text);
  } catch (e) {
    res.status(502).json({ error: "upstream fetch failed" });
  }
};
