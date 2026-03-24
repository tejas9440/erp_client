// import React, { useState, useEffect } from "react";
// import {
//     Box,
//     Button,
//     TextField,
//     Typography,
//     Switch,
//     FormControlLabel,
//     Card,
//     CardContent,
//     CardActions,
//     Dialog,
//     DialogTitle,
//     DialogContent,
//     DialogActions,
//     IconButton,
// } from "@mui/material";
// import DeleteIcon from "@mui/icons-material/Delete";
// import EditIcon from "@mui/icons-material/Edit";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import RichTextEditor from "../Components/RichTextEditor/RichTextEditor";
// import html2pdf from "html2pdf.js";
// import { useDispatch, useSelector } from "react-redux";
// import { deleteNoteAction, getAllNotesAction, } from "../Redux/Action/noteActions";
// import { useNavigate } from "react-router-dom";


// const Shownotes = () => {
//     // const [notes, setNotes] = useState([]);

//     const [viewingNote, setViewingNote] = useState(null);

//     const notes = useSelector((state) => state.notes?.notes); // ensure this matches your reducer
//     const dispatch = useDispatch();


//     useEffect(() => {
//         dispatch(getAllNotesAction());
//     }, [dispatch]);


//     const handleDelete = (id) => {
//         dispatch(deleteNoteAction(id))
//     };

//     const handleEdit = (note) => {
//         console.log(note);
//         navigate("/createnote", {
//             state: {
//                 note
//             }
//         })
//     };

//     const handleView = (note) => setViewingNote(note);

//     const downloadNote = (note, format = "html") => {
//         if (format === "pdf") {
//             // Create a temporary div to render HTML content
//             const container = document.createElement("div");
//             container.style.padding = "20px";
//             container.style.fontFamily = "Arial, sans-serif";
//             container.style.width = "800px"; // optional: match A4 width

//             // Add note title as header
//             const titleElement = document.createElement("h1");
//             titleElement.textContent = note.title || "Untitled Note";
//             titleElement.style.textAlign = "center";
//             titleElement.style.marginBottom = "20px";
//             container.appendChild(titleElement);

//             // Add the note content
//             const contentElement = document.createElement("div");
//             contentElement.innerHTML = note.content;
//             container.appendChild(contentElement);

//             const opt = {
//                 margin: 0.5,
//                 filename: `${note.title || "note"}.pdf`,
//                 image: { type: 'jpeg', quality: 0.98 },
//                 html2canvas: { scale: 2 },
//                 jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
//             };

//             html2pdf().set(opt).from(container).save();
//             return;
//         }

//         // Fallback for txt / html
//         const blob = new Blob(
//             [format === "txt" ? note.content.replace(/<[^>]*>?/gm, '') : note.content],
//             {
//                 type: format === "txt" ? "text/plain" : "text/html",
//             }
//         );
//         const link = document.createElement("a");
//         link.href = URL.createObjectURL(blob);
//         link.download = `${note.title || "note"}.${format}`;
//         link.click();
//         URL.revokeObjectURL(link.href);
//     };

//     const navigate = useNavigate()


//     return (
//         <Box sx={{}}>


//             <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
//                 <Typography variant="h5" >
//                     All Notes
//                 </Typography>
//                 <Button variant="contained" onClick={() => navigate("/createnote")}>Add Note</Button>
//             </Box>
//             <Box mt={2}>
//                 {notes?.length === 0 ? (
//                     <Typography>No notes found.</Typography>
//                 ) : (
//                     notes?.map((note, index) => (
//                         <Card key={index} sx={{ mb: 2 }}>
//                             <CardContent>
//                                 <Typography variant="h6">{note.title}</Typography>
//                                 <div
//                                     dangerouslySetInnerHTML={{
//                                         __html:
//                                             note.content?.length > 150
//                                                 ? note.content.slice(0, 150) + "..."
//                                                 : note.content || "",
//                                     }}
//                                 />

//                             </CardContent>
//                             <CardActions>
//                                 <IconButton onClick={() => handleView(note)}>
//                                     <VisibilityIcon />
//                                 </IconButton>
//                                 <IconButton onClick={() => handleEdit(note)}>
//                                     <EditIcon />
//                                 </IconButton>
//                                 <IconButton color="error" onClick={() => handleDelete(note?.id)}>
//                                     <DeleteIcon />
//                                 </IconButton>
//                                 <Button size="small" onClick={() => downloadNote(note, "pdf")}>
//                                     Download PDF
//                                 </Button>

//                             </CardActions>
//                         </Card>
//                     ))
//                 )}
//             </Box>

//             {/* View Dialog */}
//             <Dialog
//                 open={!!viewingNote}
//                 onClose={() => setViewingNote(null)}
//                 fullWidth
//                 maxWidth="md"
//             >
//                 <DialogTitle>{viewingNote?.title}</DialogTitle>
//                 <DialogContent dividers>
//                     <div
//                         dangerouslySetInnerHTML={{ __html: viewingNote?.content || "" }}
//                     />
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={() => setViewingNote(null)}>Close</Button>
//                 </DialogActions>
//             </Dialog>
//         </Box>
//     );
// };

// export default Shownotes;



import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Tooltip,
  Typography,
  Stack,
  CircularProgress,
  Chip,
} from "@mui/material";
import {
  DeleteOutline,
  EditOutlined,
  RemoveRedEyeOutlined,
  FileDownloadOutlined,
  Add,
  DescriptionOutlined,
  StickyNote2Outlined,
  Close,
} from "@mui/icons-material";
import html2pdf from "html2pdf.js";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  deleteNoteAction,
  getAllNotesAction,
} from "../Redux/Action/noteActions";
import { PageShell, PageHeader, Card, EmptyState } from "../Components/UI";

const Shownotes = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const notes = useSelector((state) => state.notes?.notes);
  const loading = useSelector((state) => state.notes?.loading);
  const [viewNote, setViewNote] = useState(null);
  const [noteToDelete, setNoteToDelete] = useState(null);

  useEffect(() => {
    dispatch(getAllNotesAction());
  }, [dispatch]);

  const downloadNote = (note, format = "html") => {
    if (format === "pdf") {
      const container = document.createElement("div");
      container.style.padding = "40px";
      container.style.fontFamily = "SF Pro, Inter, sans-serif";
      container.innerHTML = `
        <h1 style="font-size: 24px; color: #1D1D1F; border-bottom: 2px solid #F5F5F7; padding-bottom: 12px; margin-bottom: 24px;">${note.title}</h1>
        <div style="font-size: 14px; line-height: 1.6; color: #424245;">${note.content}</div>
      `;
      html2pdf().from(container).set({
        margin: 0.5,
        filename: `${note.title || "Note"}_${new Date().toLocaleDateString()}.pdf`,
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
      }).save();
      return;
    }

    const blob = new Blob(
      [format === "txt" ? note.content.replace(/<[^>]*>?/gm, "") : note.content],
      { type: format === "txt" ? "text/plain" : "text/html" }
    );
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${note.title || "note"}.${format}`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const handleDelete = async (id) => {
    await dispatch(deleteNoteAction(id));
    setNoteToDelete(null);
  };

  return (
    <PageShell>
      <PageHeader
        title="Knowledge Repository"
        subtitle="Manage your research, study materials, and clinical observations in a unified digital workspace."
        actions={
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => navigate("/createnote")}
            sx={{ 
                bgcolor: "#0071E3", 
                borderRadius: '12px', 
                textTransform: 'none', 
                fontWeight: 700, 
                px: 3,
                boxShadow: '0 8px 24px rgba(0, 113, 227, 0.2)',
                "&:hover": { bgcolor: "#0077ED" }
            }}
          >
            Create New Note
          </Button>
        }
      />

      {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 12 }}>
              <CircularProgress thickness={5} size={48} sx={{ color: '#0071E3' }} />
          </Box>
      ) : !notes || notes.length === 0 ? (
          <Box sx={{ mt: 4 }}>
            <EmptyState
                icon={<StickyNote2Outlined sx={{ fontSize: 64, color: '#E5E5E5' }} />}
                title="Workspace Exhausted"
                description="Your knowledge repository is currently empty. Initialize your research by creating your first note."
            />
          </Box>
      ) : (
        <Grid container spacing={3}>
          {notes.map((note) => (
            <Grid item key={note.id} xs={12} sm={6} lg={4}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ p: 3, flexGrow: 1 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <DescriptionOutlined sx={{ color: '#0071E3', fontSize: 20 }} />
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#1D1D1F', fontSize: '1.1rem' }}>
                            {note.title}
                        </Typography>
                    </Box>
                  </Stack>
                  <Box
                    sx={{
                      fontSize: '0.9rem',
                      color: "#6E6E73",
                      lineHeight: 1.6,
                      maxHeight: 120,
                      overflow: "hidden",
                      maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)'
                    }}
                    dangerouslySetInnerHTML={{
                      __html: note.content
                    }}
                  />
                </Box>
                
                <Box sx={{ p: 2, borderTop: '1px solid #F5F5F7', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Stack direction="row" spacing={0.5}>
                        <Tooltip title="View Insight">
                            <IconButton 
                                size="small" 
                                onClick={() => setViewNote(note)}
                                sx={{ color: '#0071E3', bgcolor: 'rgba(0,113,227,0.05)', "&:hover": { bgcolor: 'rgba(0,113,227,0.1)' } }}
                            >
                                <RemoveRedEyeOutlined fontSize="small" />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Modify Content">
                            <IconButton 
                                size="small" 
                                onClick={() => navigate("/createnote", { state: { note } })}
                                sx={{ color: '#8E8E93', "&:hover": { bgcolor: '#F5F5F7' } }}
                            >
                                <EditOutlined fontSize="small" />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Archive / Delete">
                            <IconButton 
                                size="small" 
                                color="error" 
                                onClick={() => setNoteToDelete(note)}
                                sx={{ "&:hover": { bgcolor: 'rgba(255,59,48,0.05)' } }}
                            >
                                <DeleteOutline fontSize="small" />
                            </IconButton>
                        </Tooltip>
                    </Stack>
                    
                    <Button 
                        size="small" 
                        startIcon={<FileDownloadOutlined />}
                        onClick={() => downloadNote(note, "pdf")}
                        sx={{ color: '#0071E3', fontWeight: 600, fontSize: '0.75rem', textTransform: 'none' }}
                    >
                        Export .PDF
                    </Button>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* View Note Modal */}
      <Dialog
        open={!!viewNote}
        onClose={() => setViewNote(null)}
        fullWidth
        maxWidth="md"
        PaperProps={{
            sx: { borderRadius: '24px', p: 1 }
        }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
          <Typography variant="h5" sx={{ fontWeight: 800 }}>{viewNote?.title}</Typography>
          <IconButton onClick={() => setViewNote(null)} sx={{ color: '#8E8E93' }}>
              <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ borderTop: '1px solid #F5F5F7', py: 4 }}>
          <Box className="note-content-preview" dangerouslySetInnerHTML={{ __html: viewNote?.content || "" }} />
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button 
            onClick={() => setViewNote(null)} 
            sx={{ borderRadius: '12px', textTransform: 'none', fontWeight: 600, px: 3, color: '#1D1D1F' }}
          >
            Finished Reading
          </Button>
          <Button 
            variant="contained"
            onClick={() => downloadNote(viewNote, "pdf")}
            sx={{ borderRadius: '12px', textTransform: 'none', fontWeight: 700, px: 3, bgcolor: '#1D1D1F' }}
          >
            Download Archive
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog 
        open={!!noteToDelete} 
        onClose={() => setNoteToDelete(null)}
        PaperProps={{ sx: { borderRadius: '20px' } }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>Permanently Delete Note?</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: '#6E6E73' }}>
            Are you sure you want to extinguish the knowledge entry for{" "}
            <Box component="span" sx={{ fontWeight: 700, color: '#1D1D1F' }}>"{noteToDelete?.title}"</Box>? This operation cannot be reversed.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button 
            onClick={() => setNoteToDelete(null)}
            sx={{ borderRadius: '10px', textTransform: 'none', color: '#86868B' }}
          >
            Cancel Execution
          </Button>
          <Button
            onClick={() => handleDelete(noteToDelete?.id)}
            color="error"
            variant="contained"
            sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 700, px: 3, bgcolor: '#FF3B30' }}
          >
            Confirm Deletion
          </Button>
        </DialogActions>
      </Dialog>
    </PageShell>
  );
};

export default Shownotes;
