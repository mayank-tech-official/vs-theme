"use strict";

(() => {
    const pluginManifest = {
        $schema: "https://acode.app/schema/plugin/v1.0.0.json",
        id: "acode.plugin.vs-theme",
        name: "VS Theme",
        main: "main.js",
        version: "1.0.0",
        readme: "readme.md",
        icon: "icon.png",
        keywords: ["acode", "plugin", "theme", "vscode", "syntax-highlighting"],
        price: 0,
        description: "VS Code inspired dark theme for Acode.",
        minVersionCode: 967,
        files: [],
        author: {
            name: "Mayank Sinha",
            github: "mayank-tech-official",
        },
    };

    const pluginId = pluginManifest.id;

    const settingsManager = acode.require("settings");

    const themeConfig = {
        name: "vs_theme",
        dark: true,
        background: "#1E1E1E",
        foreground: "#D4D4D4",
        activeLine: "#2A2D2E",
        selection: "#264F78",
        selectionMatch: "#264F7840",
        cursor: "#AEAFAD",
        dropdownBackground: "#181818",
        dropdownBorder: "#2D2D2D",
        matchingBracket: "#C5C5C5",
        lineNumber: "#606770",
        lineNumberActive: "#BCBCBC",
        controlKeyword: "#C586C0",
        keyword: "#569CD6",
        variable: "#9CDCFE",
        punctuation: "#D5D5D5",
        property: "#90C9E7",
        special: "#DCDCAA",
        parameter: "#9CDCFE",
        function: "#DCDCAA",
        string: "#CE9178",
        constant: "#4FC1FF",
        type: "#4EC9B0",
        class: "#4EC9B0",
        number: "#B5CEA8",
        comment: "#6A9955",
        heading: "#DCDCAA",
        regexp: "#D16969",
        tag: "#569CD6",
        operator: "#D4D4D4",
        angleBracket: "#D4D4D4",
        invalid: "#F44747",
    };

    class VSThemePlugin {
        constructor() {
            this.pluginId = pluginId;
            this.themeId = themeConfig.name;
            this.registered = false;
            this.editorThemes = null;
            this.onThemeChange = this.onThemeChange.bind(this);
        }

        buildExtensions() {
            const {
                cm: codeMirror,
                createTheme,
                createHighlightStyle,
            } = this.editorThemes;

            const tags = codeMirror.tags;
            const createRule = (tagList, styleOptions) => {
                const filteredTags = tagList.filter(Boolean);
                return filteredTags.length
                    ? {
                          tag: filteredTags,
                          ...styleOptions,
                      }
                    : null;
            };

            const highlightStyle = createHighlightStyle(
                [
                    createRule([tags.keyword], {
                        color: themeConfig.keyword,
                    }),

                    createRule([tags.controlKeyword], {
                        color: themeConfig.controlKeyword,
                    }),

                    createRule([tags.moduleKeyword], {
                        color: themeConfig.keyword,
                    }),

                    createRule([tags.modifier], {
                        color: themeConfig.keyword,
                    }),

                    createRule(
                        [tags.operator, tags.operatorKeyword, tags.url],
                        {
                            color: themeConfig.operator,
                        },
                    ),

                    createRule([tags.punctuation], {
                        color: themeConfig.punctuation,
                    }),

                    createRule([tags.separator], {
                        color: themeConfig.foreground,
                    }),

                    createRule(
                        [
                            tags.typeName,
                            tags.className,
                            tags.definition(tags.className),
                            tags.namespace,
                            tags.annotation,
                        ],
                        {
                            color: themeConfig.type,
                        },
                    ),

                    createRule([tags.tagName], {
                        color: themeConfig.tag,
                    }),

                    createRule(
                        [
                            tags.function(tags.variableName),
                            tags.function(tags.definition(tags.variableName)),
                            tags.function(tags.propertyName),
                        ],
                        {
                            color: themeConfig.function,
                        },
                    ),

                    createRule([tags.special(tags.variableName), tags.self], {
                        color: themeConfig.special,
                        fontStyle: "italic",
                    }),

                    createRule([tags.propertyName, tags.attributeName], {
                        color: themeConfig.property,
                    }),

                    createRule(
                        [
                            tags.variableName,
                            tags.local(tags.variableName),
                            tags.definition(tags.variableName),
                            tags.labelName,
                            tags.macroName,
                        ],
                        {
                            color: themeConfig.variable,
                        },
                    ),

                    createRule([tags.parameter], {
                        color: themeConfig.parameter,
                        fontStyle: "italic",
                    }),

                    createRule([tags.regexp, tags.special(tags.string)], {
                        color: themeConfig.regexp,
                    }),

                    createRule([tags.escape], {
                        color: themeConfig.special,
                    }),

                    createRule([tags.string, tags.character, tags.insert], {
                        color: themeConfig.string,
                    }),
                    createRule([tags.number, tags.bool, tags.null], {
                        color: themeConfig.number,
                    }),

                    createRule(
                        [
                            tags.constant(tags.variableName),
                            tags.constant(tags.propertyName),
                            tags.definition(tags.constant(tags.variableName)),
                        ],
                        {
                            color: themeConfig.constant,
                        },
                    ),

                    createRule([tags.comment], {
                        color: themeConfig.comment,
                        fontStyle: "italic",
                    }),

                    createRule([tags.meta, tags.processingInstruction], {
                        color: themeConfig.comment,
                    }),

                    createRule([tags.heading], {
                        fontWeight: "bold",
                        color: themeConfig.heading,
                    }),

                    createRule([tags.heading1], {
                        fontSize: "1.6em",
                        fontWeight: "bold",
                        color: themeConfig.heading,
                    }),

                    createRule([tags.heading2], {
                        fontSize: "1.4em",
                        fontWeight: "bold",
                        color: themeConfig.heading,
                    }),

                    createRule([tags.strong], {
                        fontWeight: "bold",
                    }),

                    createRule([tags.emphasis], {
                        fontStyle: "italic",
                    }),

                    createRule([tags.strikethrough], {
                        textDecoration: "line-through",
                    }),

                    createRule([tags.link], {
                        color: themeConfig.comment,
                        textDecoration: "underline",
                    }),

                    createRule([tags.invalid], {
                        color: themeConfig.invalid,
                    }),

                    createRule([tags.monospace], {
                        backgroundColor: "#2a241f",
                        borderRadius: "3px",
                        padding: "1px",
                    }),
                ].filter(Boolean),
            );

            return createTheme({
                dark: themeConfig.dark,

                styles: {
                    "&": {
                        color: themeConfig.foreground,
                        backgroundColor: themeConfig.background,
                    },

                    ".cm-content": {
                        caretColor: themeConfig.cursor,
                        fontVariantLigatures: "contextual",
                    },

                    ".cm-cursor, .cm-dropCursor": {
                        borderLeftColor: themeConfig.cursor,
                    },
                    "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection":
                        {
                            backgroundColor: themeConfig.selection,
                        },

                    ".cm-activeLine": {
                        backgroundColor: "transparent",
                        outline: `1px solid ${themeConfig.dropdownBorder}`,
                        outlineOffset: "-1px",
                    },

                    ".cm-selectionMatch": {
                        backgroundColor: themeConfig.selectionMatch,
                    },

                    "&.cm-focused .cm-matchingBracket": {
                        backgroundColor: "transparent",
                        outline: `1px solid ${themeConfig.matchingBracket}`,
                        color: themeConfig.foreground,
                    },

                    ".cm-gutters": {
                        backgroundColor: themeConfig.background,
                        color: themeConfig.lineNumber,
                        border: "none",
                    },

                    ".cm-lineNumbers .cm-activeLineGutter": {
                        color: themeConfig.lineNumberActive,
                    },

                    ".cm-tooltip": {
                        border: `1px solid ${themeConfig.dropdownBorder}`,

                        backgroundColor: themeConfig.dropdownBackground,

                        color: themeConfig.foreground,
                    },

                    ".cm-tooltip-autocomplete > ul > li[aria-selected]": {
                        background: themeConfig.selectionMatch,

                        color: themeConfig.foreground,
                    },
                },

                highlightStyle,
            });
        }

        init() {
            this.editorThemes = acode.require("editorThemes");

            this.registered = this.editorThemes.register({
                id: this.themeId,

                caption: "VS Theme",

                dark: themeConfig.dark,

                getExtension: () => this.buildExtensions(),

                config: themeConfig,
            });

            this.applyTheme(settingsManager.get("editorTheme"));

            settingsManager.on("update:editorTheme", this.onThemeChange);
        }

        applyTheme(currentTheme) {
            if (currentTheme === this.themeId) {
                editorManager.editor.setTheme(this.themeId);
            }
        }
        onThemeChange(currentTheme) {
            this.applyTheme(currentTheme);
        }

        destroy() {
            if (!this.registered || !this.editorThemes) {
                return;
            }

            settingsManager.off("update:editorTheme", this.onThemeChange);

            this.editorThemes.unregister(this.themeId);

            this.registered = false;
        }
    }

    if (window.acode) {
        const pluginInstance = new VSThemePlugin();

        acode.setPluginInit(
            pluginId,
            async (baseUrl, app, { cacheFileUrl, cacheFile }) => {
                if (!baseUrl.endsWith("/")) {
                    baseUrl += "/";
                }

                pluginInstance.baseUrl = baseUrl;

                await pluginInstance.init(app, cacheFile, cacheFileUrl);
            },
        );

        acode.setPluginUnmount(pluginId, () => {
            pluginInstance.destroy();
        });
    }
})();
