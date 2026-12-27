import assert from "node:assert/strict";
import test from "node:test";
import {
  getDir,
  getLocaleFromPath,
  localizePath,
  normalizePathname,
  switchLocalePath,
} from "../src/i18n/config.ts";
import {
  content,
  sharedCompany,
  windTurbineModels,
} from "../src/i18n/content.ts";

test("URL localization normalizes trailing slashes consistently across fa and en routes", () => {
  assert.equal(normalizePathname("/power-engineering/"), "/power-engineering");
  assert.equal(normalizePathname("/"), "/");

  assert.equal(getLocaleFromPath("/power-engineering"), "fa");
  assert.equal(getLocaleFromPath("/en/power-engineering/"), "en");
  assert.equal(getDir("fa"), "rtl");
  assert.equal(getDir("en"), "ltr");

  assert.equal(
    localizePath("/power-engineering/", "en"),
    "/en/power-engineering",
  );
  assert.equal(
    localizePath("/en/power-engineering/", "fa"),
    "/power-engineering",
  );
  assert.equal(switchLocalePath("/turbines/", "en"), "/en/turbines");
  assert.equal(switchLocalePath("/en/", "fa"), "/");
  assert.equal(localizePath("/webmail/", "en"), "/webmail");
});

test("Bilingual fa/en content maintains 100% structural parity and dual-pillar coverage", () => {
  assert.deepEqual(
    Object.keys(content.fa).sort(),
    Object.keys(content.en).sort(),
  );
  assert.deepEqual(
    Object.keys(content.fa.nav).sort(),
    Object.keys(content.en.nav).sort(),
  );
  assert.deepEqual(
    Object.keys(content.fa.meta).sort(),
    Object.keys(content.en.meta).sort(),
  );
  assert.deepEqual(
    Object.keys(content.fa.powerSection).sort(),
    Object.keys(content.en.powerSection).sort(),
  );
  assert.deepEqual(
    Object.keys(content.fa.aboutSection).sort(),
    Object.keys(content.en.aboutSection).sort(),
  );
  assert.equal(content.fa.aboutSection.registeredScope.groups.length, 4);
  assert.equal(content.en.aboutSection.registeredScope.groups.length, 4);

  // Verify 6 turbine models (WT-1K through WT-20K) with corrected 110V ratings
  assert.equal(windTurbineModels.length, 6);
  assert.equal(windTurbineModels[3].model, "WT-5K");
  assert.equal(windTurbineModels[3].outputVoltage, "110 V / 220 V / 240 V");

  // Verify Industrial & Power Electrical Engineering pillar depth
  assert.equal(content.fa.powerSection.domains.length, 4);
  assert.equal(content.en.powerSection.domains.length, 4);
  assert.equal(content.fa.powerSection.matrixRows.length, 4);
  assert.equal(content.en.powerSection.matrixRows.length, 4);

  // Verify every power domain topicKey maps to an actual contact form topicOption
  const faTopicKeys = new Set(
    content.fa.contactSection.topicOptions.map((o) => o.key),
  );
  const enTopicKeys = new Set(
    content.en.contactSection.topicOptions.map((o) => o.key),
  );
  assert.deepEqual([...faTopicKeys].sort(), [...enTopicKeys].sort());

  for (const domain of content.fa.powerSection.domains) {
    assert.ok(
      faTopicKeys.has(domain.topicKey),
      `Missing contact topic key: ${domain.topicKey}`,
    );
  }

  // Ensure verified corporate identifiers match 1.docx and contain no legacy brochure phone/domain
  assert.equal(sharedCompany.domain, "yektaenergykardo.ir");
  assert.equal(content.fa.nationalId, "۱۴۰۰۶۱۳۶۶۶۲");
  assert.equal(content.en.registrationNo, "10528");
  // Verify updated phone numbers and ensure legacy numbers are completely removed
  assert.equal(sharedCompany.phoneHref, "tel:+988733666711");
  assert.equal(sharedCompany.mobileHref, "tel:+98937702282");
  assert.equal(content.fa.phoneDisplay, "۰۸۷۳۳۶۶۶۷۱۱");
  assert.equal(content.fa.mobileDisplay, "۰۹۳۷۷۰۲۲۸۲");
  assert.equal(content.en.phoneDisplay, "+98 87 3366 6711");
  assert.equal(content.en.mobileDisplay, "+98 937 702 282");

  // Verify updated address and postal code
  assert.equal(sharedCompany.postalCode, "6616875198");
  assert.equal(
    content.fa.address,
    "کردستان، سنندج، شهرک صنعتی ۱، خیابان تعاون، خیابان ۱۴ متری، پلاک ۰، ساختمان یدالله رحمانی، طبقه همکف",
  );
  assert.equal(
    content.en.address,
    "Ground Floor, Yadollah Rahmani Building, No. 0, 14-Metri St., Ta'avon St., Industrial Town 1, Sanandaj, Kurdistan, Iran",
  );
  assert.equal(content.fa.postalCode, "۶۶۱۶۸۷۵۱۹۸");
  assert.equal(content.en.postalCode, "6616875198");

  const serialized = JSON.stringify(content);
  assert.ok(
    !serialized.includes("33730554"),
    "Legacy outdated landline must not appear in content",
  );
  assert.ok(
    !serialized.includes("33666710"),
    "Previous landline must not appear in content",
  );
  assert.ok(
    !serialized.includes("7612985"),
    "Previous mobile must not appear in content",
  );
  assert.ok(
    !serialized.includes("۳۳۶۶۶۷۱۰"),
    "Previous Persian landline must not appear in content",
  );
  assert.ok(
    !serialized.includes("۷۶۱۲۹۸۵"),
    "Previous Persian mobile must not appear in content",
  );
  assert.ok(
    !serialized.includes("دوشان"),
    "Previous Persian address must not appear in content",
  );
  assert.ok(
    !serialized.includes("مشاهیر"),
    "Previous Persian address must not appear in content",
  );
  assert.ok(
    !serialized.includes("Dushan"),
    "Previous English address must not appear in content",
  );
  assert.ok(
    !serialized.includes("Mashahir"),
    "Previous English address must not appear in content",
  );
});
