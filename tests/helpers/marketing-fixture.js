import vm from "node:vm";
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
export function validMarketingRequest(overrides = {}) {
  return {
    submissionId: randomUUID(),
    lang: "en",
    configRevision: 1,
    company: "Example Trading",
    contact: "Example Contact",
    email: "customer@example.com",
    phone: "+971501234567",
    emirate: "dubai",
    industry: "Retail / e-commerce",
    presence: {
      website: "https://example.com",
      instagram: "",
      facebook: "",
      tiktok: "",
      adAccounts: "none",
    },
    planId: "launch",
    platforms: ["facebook", "instagram"],
    objectives: ["leads"],
    audience: "Adults in Dubai interested in our retail products.",
    languages: ["en"],
    adBudgetFils: 100000,
    addons: [],
    consent: true,
    website: "",
    ...overrides,
  };
}
export function googleMarketingFixture() {
  const sheets = new Map();
  const sent = [];
  let failingRecipient = "";
  function makeSheet(name) {
    const rows = [];
    const sheet = {
      rows,
      getLastRow: () => rows.length,
      appendRow: (row) => rows.push(row.slice()),
      setFrozenRows() {},
      getDataRange: () => ({ getValues: () => rows.map((row) => row.slice()) }),
      getRange(row, column, height = 1, width = 1) {
        const range = {
          getValue: () => rows[row - 1]?.[column - 1] ?? "",
          getValues: () =>
            Array.from({ length: height }, (_, r) =>
              Array.from(
                { length: width },
                (_, c) => rows[row + r - 1]?.[column + c - 1] ?? "",
              ),
            ),
          setValue(value) {
            if (!rows[row - 1]) rows[row - 1] = [];
            rows[row - 1][column - 1] = value;
            return range;
          },
          setValues(values) {
            for (let r = 0; r < values.length; r++) {
              if (!rows[row + r - 1]) rows[row + r - 1] = [];
              for (let c = 0; c < values[r].length; c++)
                rows[row + r - 1][column + c - 1] = values[r][c];
            }
            return range;
          },
          setBackground: () => range,
          setFontColor: () => range,
          setFontWeight: () => range,
          createTextFinder(text) {
            return {
              matchEntireCell() {
                return this;
              },
              findNext() {
                const index = rows.findIndex(
                  (value, i) =>
                    i >= row - 1 && String(value[column - 1]) === text,
                );
                return index < 0 ? null : { getRow: () => index + 1 };
              },
            };
          },
        };
        return range;
      },
    };
    sheets.set(name, sheet);
    return sheet;
  }
  makeSheet("Enquiries").appendRow(["Existing enquiries stay untouched"]);
  const book = {
    getSheetByName: (name) => sheets.get(name),
    insertSheet: makeSheet,
    getUrl: () => "https://example.com/test-sheet",
  };
  const properties = {
    WEBHOOK_TOKEN: "test-marketing-secret",
    SPREADSHEET_ID: "test-sheet",
    NOTIFY_EMAIL: "owner@example.com",
  };
  const context = vm.createContext({
    console,
    Date,
    PropertiesService: {
      getScriptProperties: () => ({ getProperty: (key) => properties[key] }),
    },
    SpreadsheetApp: { openById: () => book, flush() {} },
    LockService: {
      getScriptLock() {
        let locked = false;
        return {
          waitLock() {
            locked = true;
          },
          hasLock: () => locked,
          releaseLock() {
            locked = false;
          },
        };
      },
    },
    ContentService: {
      MimeType: { JSON: "application/json" },
      createTextOutput: (body) => ({ setMimeType: () => JSON.parse(body) }),
    },
    MailApp: {
      sendEmail(message) {
        if (message.to === failingRecipient) throw Error("Test mail failure");
        sent.push(message);
      },
    },
  });
  vm.runInContext(
    readFileSync("integrations/google-apps-script/Code.gs", "utf8"),
    context,
  );
  const run = (payload) =>
    context.doPost({ postData: { contents: JSON.stringify(payload) } });
  return {
    sheets,
    sent,
    run,
    failRecipient: (value) => {
      failingRecipient = value;
    },
    fetch: async (_url, options) => ({
      ok: true,
      json: async () => run(JSON.parse(options.body)),
    }),
  };
}
