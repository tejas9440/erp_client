import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Tabs, Tab, Box, Button, Divider, Dialog } from "@mui/material";
import KanbanBoard from "../../Components/KanbanBoard/KanbanBoard";
import MygivenTask from "../../Components/KanbanBoard/MygivenTask";
import AdminTaskView from "../../Components/KanbanBoard/AdminTaskView";
import { useNavigate } from "react-router-dom";
import { Add } from "@mui/icons-material";
import QuickTask from "../../Components/QuickTask/QuickTask";
import AdminTaskFilter from "../../Components/AdminTaskFilter/AdminTaskFilter";
import { PageShell, PageHeader } from "../../Components/UI";

const ShowtaskPage = () => {
  const { role } = useSelector((state) => state.auth.user || {});
  const [activeTab, setActiveTab] = useState(0);
  const [dopen, setdopen] = useState(false);
  const navigate = useNavigate();

  const isAdmin = role === "admin";

  const tabList = [
    ...(isAdmin
      ? [{ label: "Admin View", component: <AdminTaskView />, key: "admin" }]
      : []),
    { label: "My Tasks", component: <KanbanBoard />, key: "mytask" },
    { label: "Given Tasks", component: <MygivenTask />, key: "giventask" },
  ];

  return (
    <PageShell sx={{ pb: 0 }}>
      <PageHeader
        title="Tasks"
        subtitle="Track and manage your project deliverables with precision."
        actions={
          <>
            <Button
              id="addtask-btn"
              variant="contained"
              disableElevation
              startIcon={<Add sx={{ fontSize: 20 }} />}
              onClick={() => navigate("/addtask")}
              sx={{ 
                bgcolor: "#0071E3", 
                borderRadius: "10px",
                px: 3,
                "&:hover": { bgcolor: "#0077ED" } 
              }}
            >
              Add Task
            </Button>
            <Button
              id="quicktask-btn"
              variant="outlined"
              startIcon={<Add sx={{ fontSize: 20 }} />}
              onClick={() => setdopen(true)}
              sx={{
                borderRadius: "10px",
                borderColor: "#E5E5E5",
                color: "#1D1D1F",
                px: 3,
                "&:hover": { bgcolor: "#F5F5F7", borderColor: "#D1D1D1" },
              }}
            >
              Quick Task
            </Button>
          </>
        }
      />

      {/* ── Tab Bar ─────────────────────────────────────────────────── */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 2,
          mb: 4,
        }}
      >
        <Box
          sx={{
            bgcolor: "rgba(0,0,0,0.03)",
            borderRadius: "12px",
            p: 0.5,
            display: "inline-flex",
          }}
        >
          <Tabs
            value={activeTab}
            onChange={(_, v) => setActiveTab(v)}
            variant="scrollable"
            scrollButtons="auto"
            TabIndicatorProps={{ style: { display: "none" } }}
            sx={{
              minHeight: 0,
              "& .MuiTab-root": {
                textTransform: "none",
                fontWeight: 600,
                fontSize: "0.9375rem",
                px: 3,
                py: 1,
                borderRadius: "10px",
                minHeight: 0,
                color: "#86868B",
                transition: "all 0.2s cubic-bezier(0.25, 0.1, 0.25, 1)",
                "&.Mui-selected": {
                  bgcolor: "#ffffff",
                  color: "#1D1D1F",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                },
                "&:hover:not(.Mui-selected)": {
                  color: "#1D1D1F",
                },
              },
            }}
          >
            {tabList.map((tab, i) => (
              <Tab key={i} label={tab.label} />
            ))}
          </Tabs>
        </Box>

        {/* Filters */}
        <AdminTaskFilter current={tabList[activeTab]?.key} />
      </Box>

      {/* ── Content ─────────────────────────────────────────────────── */}
      <Box sx={{ mb: 4 }}>
        {tabList[activeTab]?.component}
      </Box>

      {/* ── Quick Task Dialog ────────────────────────────────────────── */}
      <Dialog
        open={dopen}
        onClose={() => setdopen(false)}
        BackdropProps={{
          sx: {
            backgroundColor: "rgba(0,0,0,0.4)",
            backdropFilter: "blur(10px)",
          },
        }}
        PaperProps={{
          sx: { 
            backgroundColor: "transparent", 
            boxShadow: "none",
            maxWidth: "none",
            m: 0 
          },
        }}
      >
        <QuickTask setdopen={setdopen} />
      </Dialog>
    </PageShell>
  );
};


export default ShowtaskPage;
