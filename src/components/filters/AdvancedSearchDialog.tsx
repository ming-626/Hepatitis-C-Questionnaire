import React, { useState } from "react";

interface AdvancedSearchDialogProps {
  open: boolean;
  queryData: Array<{
    id: string;
    displayName: string;
    valueType: string;
    optionSet?: { id: string };
  }>;
  optionSets: Record<string, { options: Array<{ code: string; name: string }> }>;
  onClose: () => void;
  onConfirm: (filters: Record<string, { type: string; value: string }>) => void;
}

export const AdvancedSearchDialog: React.FC<AdvancedSearchDialogProps> = ({
  open,
  queryData,
  optionSets,
  onClose,
  onConfirm,
}) => {
  const [filters, setFilters] = useState<Record<string, { type: string; value: string }>>({});

  if (!open) return null;

  const handleFilterChange = (fieldId: string, type: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [fieldId]: { type, value }
    }));
  };

  const handleSubmit = () => {
    onConfirm(filters);
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.25)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1001
      }}
      role="dialog"
      aria-modal="true"
    >
      <div style={{ 
        background: "#fff", 
        width: "min(600px, 92vw)", 
        maxHeight: "80vh", 
        borderRadius: 8, 
        boxShadow: "0 8px 24px rgba(0,0,0,0.15)", 
        display: "flex", 
        flexDirection: "column",
        padding: 16
      }}>
        <div style={{ 
          padding: "12px 16px", 
          borderBottom: "1px solid var(--border)", 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "space-between" 
        }}>
          <strong>高级查询</strong>
          <button onClick={onClose}>×</button>
        </div>

        <div style={{ padding: 16, overflowY: "auto" }}>
          {queryData.length === 0 ? (
            <div style={{ textAlign: "center", padding: 20 }}>
              无可高级查询字段
            </div>
          ) : (
            queryData.map(field => (
              <div key={field.id} style={{ marginBottom: 16 }}>
                <label style={{ display: "block", marginBottom: 8 }}>
                  {field.displayName}
                </label>
                
                {field.optionSet ? (
                  <select
                    value={filters[field.id]?.value || ""}
                    onChange={e => handleFilterChange(field.id, "eq", e.target.value)}
                    style={{ width: "100%", padding: 8 }}
                  >
                    <option value="">请选择</option>
                    {optionSets[field.optionSet.id]?.options.map(option => (
                      <option key={option.code} value={option.code}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                ) : field.valueType === "DATE" ? (
                  <div style={{ display: "flex", gap: 8 }}>
                    <input
                      type="date"
                      placeholder="开始日期"
                      onChange={e => handleFilterChange(field.id, "gt", e.target.value)}
                      style={{ flex: 1, padding: 8 }}
                    />
                    <input
                      type="date"
                      placeholder="结束日期"
                      onChange={e => handleFilterChange(field.id, "lt", e.target.value)}
                      style={{ flex: 1, padding: 8 }}
                    />
                  </div>
                ) : (
                  <div style={{ display: "flex", gap: 8 }}>
                    <select
                      value={filters[field.id]?.type || "eq"}
                      onChange={e => {
                        const type = e.target.value;
                        handleFilterChange(field.id, type, filters[field.id]?.value || "");
                      }}
                      style={{ width: 120, padding: 8 }}
                    >
                      <option value="eq">精确匹配</option>
                      <option value="like">模糊匹配</option>
                    </select>
                    <input
                      type="text"
                      placeholder="输入查询值"
                      value={filters[field.id]?.value || ""}
                      onChange={e => handleFilterChange(field.id, filters[field.id]?.type || "eq", e.target.value)}
                      style={{ flex: 1, padding: 8 }}
                    />
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        <div style={{ 
          padding: 16, 
          borderTop: "1px solid var(--border)", 
          display: "flex", 
          justifyContent: "flex-end",
          gap: 8
        }}>
          <button onClick={onClose}>取消</button>
          <button 
            onClick={handleSubmit}
            style={{ background: "#1890ff", color: "#fff" }}
          >
            确认
          </button>
        </div>
      </div>
    </div>
  );
};
