import fs from "fs";
import path from "path";

const root = process.cwd();
const src = path.join(root, "src");

// ---------------------
// helpers (safe & idempotent)
// ---------------------
const ensureDir = (dir) => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        console.log(`📁 created: ${dir}`);
    }
};

const ensureFile = (file) => {
    if (!fs.existsSync(file)) {
        fs.writeFileSync(file, "", "utf8");
        console.log(`📄 created: ${file}`);
    }
};

// ---------------------
// directories
// ---------------------
[
    "components/layout",
    "components/home",
    "components/common",
    "data",
    "app/services",
].forEach((dir) => ensureDir(path.join(src, dir)));

// ---------------------
// files
// ---------------------

// layout
ensureFile(path.join(src, "components/layout/Header.tsx"));
ensureFile(path.join(src, "components/layout/Header.module.css"));
ensureFile(path.join(src, "components/layout/Footer.tsx"));
ensureFile(path.join(src, "components/layout/Footer.module.css"));

// home sections
[
    "HeroSection",
    "AboutSection",
    "ServicesSection",
    "CareersSection",
    "ContactSection",
].forEach((name) => {
    ensureFile(path.join(src, `components/home/${name}.tsx`));
    ensureFile(path.join(src, `components/home/${name}.module.css`));
});

// common
ensureFile(path.join(src, "components/common/Button.tsx"));
ensureFile(path.join(src, "components/common/Button.module.css"));

// data
ensureFile(path.join(src, "data/services.ts"));

// services page
ensureFile(path.join(src, "app/services/page.tsx"));

console.log("✅ Folder & empty file structure created successfully.");
