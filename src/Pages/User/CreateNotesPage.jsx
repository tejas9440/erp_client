import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Stack,
  CircularProgress,
} from "@mui/material";
import {
  SaveOutlined,
  ArrowBackIosNewOutlined,
  DescriptionOutlined,
  AutoFixHighOutlined,
} from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import RichTextEditor from "../../Components/RichTextEditor/RichTextEditor";
import {
  createNoteAction,
  updateNoteAction,
} from "../../Redux/Action/noteActions";
import { PageShell, PageHeader, Card, CardBody } from "../../Components/UI";

const fieldStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#F5F5F7",
    transition: "all 0.2s ease",
    border: "1px solid transparent",
    "&:hover": {
      backgroundColor: "#E8E8ED",
    },
    "&.Mui-focused": {
      backgroundColor: "#FFFFFF",
      "& .MuiOutlinedInput-notchedOutline": {
        borderWidth: "2px",
        borderColor: "#0071E3",
      },
    },
  },
  "& .MuiInputLabel-root": {
    fontSize: "0.9rem",
    color: "#6E6E73",
    "&.Mui-focused": {
      color: "#0071E3",
    },
  },
};

const CreateNotesPage = () => {
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();

  useEffect(() => {
    if (state) {
      setNoteTitle(state?.note?.title || "");
      setNoteContent(state?.note?.content || "");
    }
  }, [state]);

  const handleSave = async () => {
    if (!noteTitle.trim() || !noteContent.trim()) return;

    setIsSaving(true);
    const payload = {
      title: noteTitle.trim(),
      content: noteContent,
    };

    try {
      if (state) {
        await dispatch(
          updateNoteAction({ id: state?.note?.id, data: payload }),
        ).unwrap();
      } else {
        await dispatch(createNoteAction(payload)).unwrap();
      }
      navigate("/notes");
    } catch (error) {
      console.error("Failed to save note:", error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <PageShell>
      <PageHeader
        title={state ? "Refine Knowledge Entry" : "Initialize New Insight"}
        subtitle="Document research findings, clinical observations, or academic notes in your personal repository."
        actions={
          <Button
            variant="outlined"
            startIcon={<ArrowBackIosNewOutlined sx={{ fontSize: 14 }} />}
            onClick={() => navigate("/notes")}
            sx={{
              borderRadius: "12px",
              textTransform: "none",
              fontWeight: 600,
              px: 3,
              border: "1px solid #E5E5E5",
              color: "#1D1D1F",
            }}
          >
            Discard Changes
          </Button>
        }
      />

      <Box sx={{ maxWidth: 1000, mx: "auto", mt: 4 }}>
        <Card>
          <CardBody sx={{ p: 4 }}>
            <Box sx={{ mb: 4, display: "flex", alignItems: "center", gap: 2 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: "14px",
                  bgcolor: "rgba(0,113,227,0.05)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <DescriptionOutlined sx={{ color: "#0071E3" }} />
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 700, fontSize: "1.1rem" }}>
                  Article Metadata
                </Typography>
                <Typography sx={{ color: "#86868B", fontSize: "0.85rem" }}>
                  Define the visual identity of this record
                </Typography>
              </Box>
            </Box>

            <TextField
              fullWidth
              label="Insight Nomenclature"
              placeholder="e.g. Observations on Neural Plasticity"
              variant="outlined"
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              sx={{ ...fieldStyle, mb: 4 }}
            />

            <Box sx={{ mb: 4 }}>
              <Box
                sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}
              >
                <AutoFixHighOutlined sx={{ fontSize: 18, color: "#0071E3" }} />
                <Typography sx={{ fontWeight: 700, fontSize: "0.95rem" }}>
                  Content Workspace
                </Typography>
              </Box>
              <Box
                sx={{
                  borderRadius: "16px",
                  border: "1px solid #E5E5E5",
                  overflow: "hidden",
                  "& .ql-toolbar": {
                    border: "none",
                    borderBottom: "1px solid #F5F5F7",
                    bgcolor: "#F5F5F7",
                    p: 1.5,
                  },
                  "& .ql-container": {
                    border: "none",
                    minHeight: "400px",
                    fontSize: "1rem",
                    backgroundColor: "#FFFFFF",
                    fontFamily: "SF Pro, Inter, sans-serif",
                  },
                }}
              >
                <RichTextEditor
                  value={noteContent}
                  onChange={setNoteContent}
                  title={noteTitle}
                  isedit={state}
                />
              </Box>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 2,
                pt: 2,
                borderTop: "1px solid #F5F5F7",
              }}
            >
              <Button
                variant="text"
                onClick={() => navigate("/notes")}
                sx={{
                  borderRadius: "12px",
                  textTransform: "none",
                  fontWeight: 600,
                  px: 4,
                  color: "#86868B",
                }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                onClick={handleSave}
                disabled={!noteTitle.trim() || !noteContent.trim() || isSaving}
                startIcon={
                  isSaving ? (
                    <CircularProgress size={16} color="inherit" />
                  ) : (
                    <SaveOutlined />
                  )
                }
                sx={{
                  py: 1.5,
                  px: 5,
                  borderRadius: "12px",
                  textTransform: "none",
                  fontWeight: 700,
                  bgcolor: "#0071E3",
                  boxShadow: "0 8px 24px rgba(0, 113, 227, 0.2)",
                  "&:hover": {
                    bgcolor: "#0077ED",
                    transform: "translateY(-1px)",
                  },
                }}
              >
                {state ? "Update Note" : "Save Note"}
              </Button>
            </Box>
          </CardBody>
        </Card>
      </Box>
    </PageShell>
  );
};

export default CreateNotesPage;
