"use client";

import { useState } from "react";

export default function Home() {
  const [pageTitle, setPageTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [h1Text, setH1Text] = useState("");
  const [pageContent, setPageContent] = useState("");
  const [imageAltCount, setImageAltCount] = useState("0");
  const [imageTotalCount, setImageTotalCount] = useState("0");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function auditSEO() {
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("https://seo-audit-api-tlho.onrender.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          page_title: pageTitle,
          meta_description: metaDescription,
          h1_text: h1Text,
          page_content: pageContent,
          image_alt_count: Number(imageAltCount),
          image_total_count: Number(imageTotalCount)
        })
      });

      const data = await response.json();
      setResult(data);
    } catch {
      alert("Backend connection failed.");
    }

    setLoading(false);
  }

  function getGradeColor(grade: string) {
    if (grade === "Good") return "text-green-600";
    if (grade === "Needs Improvement") return "text-yellow-600";
    return "text-red-600";
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-8">
        <h1 className="text-3xl font-bold mb-2">SEO Audit Tool</h1>

        <p className="text-gray-600 mb-8">
          Enter basic page details and get an SEO score with suggestions.
        </p>

        <div className="space-y-4">
          <input
            className="border rounded-xl p-3 w-full"
            placeholder="Page title"
            value={pageTitle}
            onChange={(e) => setPageTitle(e.target.value)}
          />

          <textarea
            className="border rounded-xl p-3 w-full h-24"
            placeholder="Meta description"
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
          />

          <input
            className="border rounded-xl p-3 w-full"
            placeholder="H1 heading"
            value={h1Text}
            onChange={(e) => setH1Text(e.target.value)}
          />

          <textarea
            className="border rounded-xl p-3 w-full h-40"
            placeholder="Page content"
            value={pageContent}
            onChange={(e) => setPageContent(e.target.value)}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              className="border rounded-xl p-3"
              type="number"
              placeholder="Images with alt text"
              value={imageAltCount}
              onChange={(e) => setImageAltCount(e.target.value)}
            />

            <input
              className="border rounded-xl p-3"
              type="number"
              placeholder="Total images"
              value={imageTotalCount}
              onChange={(e) => setImageTotalCount(e.target.value)}
            />
          </div>
        </div>

        <button
          onClick={auditSEO}
          disabled={loading || !pageTitle || !metaDescription}
          className="mt-6 bg-black text-white px-6 py-3 rounded-xl disabled:bg-gray-400"
        >
          {loading ? "Auditing..." : "Run SEO Audit"}
        </button>

        {result && (
          <div className="mt-8 border rounded-2xl p-6 bg-gray-50">
            <h2 className="text-2xl font-bold mb-4">SEO Result</h2>

            <p>
              <strong>Score:</strong> {result.seo_score}/100
            </p>

            <p className={`text-xl font-bold mt-2 ${getGradeColor(result.grade)}`}>
              Grade: {result.grade}
            </p>

            <div className="w-full bg-gray-200 rounded-full h-4 mt-4">
              <div
                className="bg-black h-4 rounded-full"
                style={{ width: `${result.seo_score}%` }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="border rounded-xl p-4 bg-white">
                <strong>Title Length</strong>
                <p>{result.title_length}</p>
              </div>

              <div className="border rounded-xl p-4 bg-white">
                <strong>Meta Length</strong>
                <p>{result.meta_description_length}</p>
              </div>

              <div className="border rounded-xl p-4 bg-white">
                <strong>Word Count</strong>
                <p>{result.word_count}</p>
              </div>
            </div>

            {result.suggestions.length > 0 && (
              <>
                <h3 className="font-semibold mt-6">Suggestions</h3>
                <ul className="list-disc ml-6 mt-2">
                  {result.suggestions.map((item: string, index: number) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </div>
    </main>
  );
}