import { Select } from "antd";
import { useTranslation } from "react-i18next";
import vi from "@/assets/flags/vi.png";
import en from "@/assets/flags/en.png";

const languages = [
  { code: "vi", name: "Tiếng Việt", flag: vi },
  { code: "en", name: "English", flag: en },
];

export const SelectLanguage = () => {
  const { i18n } = useTranslation();

  const currentLangCode = i18n.language?.slice(0, 2) || "vi";

  const handleChange = (code: string) => {
    i18n.changeLanguage(code);
    localStorage.setItem("lang", code);
  };

  return (
    <Select
      value={currentLangCode}
      onChange={handleChange}
      style={{ width: 130 }}
      size="small"
      options={languages.map((lang) => ({
        value: lang.code,
        label: (
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <img
              src={lang.flag}
              alt={lang.name}
              style={{
                width: "16px",
                objectFit: "cover",
                borderRadius: "1px",
                border: "none",
                outline: "none",
              }}
            />
            <span>{lang.name}</span>
          </div>
        ),
      }))}
    />
  );
};
