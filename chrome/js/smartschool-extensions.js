"use strict";

const extensionApi = typeof browser !== "undefined" ? browser : chrome;
const extensionsStatusElement = document.getElementById("extensions-status");
const extensionsListElement = document.getElementById("extensions-list");

function getInstalledExtensions() {
  if (!extensionApi.management || typeof extensionApi.management.getAll !== "function") {
    return Promise.reject(new Error("Deze browser kan geïnstalleerde extensies niet weergeven."));
  }
  if (typeof browser !== "undefined") {
    return browser.management.getAll();
  }
  return new Promise((resolve, reject) => {
    chrome.management.getAll((extensions) => {
      const error = chrome.runtime.lastError;
      if (error) reject(new Error(error.message));
      else resolve(extensions);
    });
  });
}

function isSmartschoolExtension(extension) {
  const nameAndDescription = `${extension.name || ""} ${extension.description || ""}`.toLowerCase();
  const hostPermissions = Array.isArray(extension.hostPermissions) ? extension.hostPermissions : [];
  return nameAndDescription.includes("smartschool") ||
    hostPermissions.some((permission) => permission.toLowerCase().includes("smartschool.be"));
}

function canAccessSmartschool(extension) {
  const permissions = [
    ...(Array.isArray(extension.hostPermissions) ? extension.hostPermissions : []),
    ...(Array.isArray(extension.permissions) ? extension.permissions : []),
  ];
  return permissions.some((permission) => {
    const normalized = permission.toLowerCase();
    return normalized.includes("smartschool.be") ||
      normalized === "<all_urls>" ||
      /^(?:\*|https?):\/\/\*\/\*$/.test(normalized);
  });
}

function addExtensionText(card, className, text) {
  const element = document.createElement("span");
  element.className = className;
  element.textContent = text;
  card.append(element);
  return element;
}

function renderInstalledExtensions(extensions) {
  const otherExtensions = extensions.filter((extension) =>
    extension.type === "extension" &&
    extension.id !== extensionApi.runtime.id &&
    isSmartschoolExtension(extension)
  );

  if (otherExtensions.length === 0) {
    extensionsStatusElement.textContent = "Geen andere Smartschool-extensies gevonden.";
    return;
  }

  extensionsStatusElement.textContent = `${otherExtensions.length} ${otherExtensions.length === 1 ? "extensie" : "extensies"} gevonden:`;
  for (const extension of otherExtensions) {
    const card = document.createElement("article");
    card.className = "extension-card";
    const name = document.createElement("strong");
    name.textContent = extension.name || "Naamloze extensie";
    card.append(name);

    const version = extension.version ? `Versie ${extension.version}` : "Versie onbekend";
    addExtensionText(card, "extension-meta", version);
    addExtensionText(card, "extension-meta", extension.enabled ? "Ingeschakeld" : "Uitgeschakeld");
    if (extension.description) addExtensionText(card, "extension-description", extension.description);

    const hasOverlap = canAccessSmartschool(extension);
    addExtensionText(
      card,
      `extension-compatibility ${hasOverlap ? "overlap" : "clear"}`,
      hasOverlap
        ? "Mogelijke overlap: deze extensie heeft toegang tot Smartschool. Geen bevestigde bug."
        : "Geen gedeelde Smartschool-toegang gevonden; dit sluit problemen niet helemaal uit."
    );
    extensionsListElement.append(card);
  }
}

getInstalledExtensions().then(
  renderInstalledExtensions,
  (error) => {
    extensionsStatusElement.textContent = `Geïnstalleerde extensies konden niet worden geladen: ${error.message}`;
  }
);
