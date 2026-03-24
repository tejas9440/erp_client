import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  TextField,
  Button,
  Autocomplete,
  CircularProgress,
  IconButton,
  Modal,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  ListItemSecondaryAction,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Grid,
  Tooltip,
  Stack,
  Fade,
} from "@mui/material";
import {
  Download,
  Close,
  PictureAsPdf,
  InsertDriveFile,
  Delete,
  CloudUpload,
  Visibility,
  FilePresent,
  ArrowBack,
  AutoAwesome,
} from "@mui/icons-material";
import { adddocumentAction, deletedocumentsyAction, getdocumentsyAction } from "../../Redux/Action/userActions";
import { PageShell, PageHeader, Card, CardBody, CardHeader, EmptyState } from "../../Components/UI";

const DOCUMENT_TYPES = [
  "appointment_letter",
  "joining_letter",
  "promotion_letter",
  "degree_certificate",
  "expc_ertificate",
];

const fieldStyle = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    backgroundColor: '#ffffff',
    transition: 'all 0.2s ease',
    '&:hover': {
      backgroundColor: '#f9f9fb',
    },
    '&.Mui-focused': {
      backgroundColor: '#ffffff',
      '& .MuiOutlinedInput-notchedOutline': {
        borderWidth: '2px',
        borderColor: '#0071E3',
      },
    },
  },
  '& .MuiInputLabel-root': {
    fontSize: '0.95rem',
    color: '#6E6E73',
    '&.Mui-focused': {
      color: '#0071E3',
    },
  },
};

const UserDocumentsPage = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = location.state || {};

  const [loading, setLoading] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [selectedType, setSelectedType] = useState(null);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [open, setOpen] = useState(false);
  const [deleteid, setdeleteid] = useState("");

  const fetchDocuments = () => {
    if (!id) return;
    setLoading(true);
    dispatch(getdocumentsyAction(id))
      .unwrap()
      .then((res) => setDocuments(res?.data || []))
      .catch((err) => console.error("Failed to fetch documents:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchDocuments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, dispatch]);

  const handleUpload = async () => {
    if (!selectedType || !file) {
      alert("Please select a type and file");
      return;
    }

    const formData = new FormData();
    formData.append("userId", id);
    formData.append("type", selectedType);
    formData.append("document", file);

    setUploading(true);
    try {
      await dispatch(adddocumentAction(formData)).unwrap();
      setFile(null);
      setSelectedType(null);
      fetchDocuments();
    } catch (err) {
      console.error("Failed to upload document:", err);
    } finally {
      setUploading(false);
    }
  };

  const handleOpen = (id) => {
    setOpen(true)
    setdeleteid(id)
  };
  const handleClose = () => {
    setOpen(false)
    setdeleteid("")
  };

  const handleConfirmDelete = () => {
    dispatch(deletedocumentsyAction(deleteid)).unwrap().then(() => {
      fetchDocuments();
    })
    handleClose();
  };

  const handleDownload = async (url) => {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to download file");
      const blob = await res.blob();
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = url.split("/").pop();
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress thickness={4} size={48} sx={{ color: '#0071E3' }} />
      </Box>
    );
  }

  return (
    <PageShell>
      <PageHeader
        title="Document Management"
        subtitle="Securely store and manage employee certifications, letters, and identity records."
        actions={
          <Button
            variant="outlined"
            onClick={() => navigate(-1)}
            startIcon={<ArrowBack />}
            sx={{ borderRadius: '10px', textTransform: 'none' }}
          >
            Back to Directory
          </Button>
        }
      />

      <Grid container spacing={4}>
        {/* Upload Section */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ position: 'sticky', top: 24 }}>
            <CardHeader 
              title="Archive New Record" 
              subtitle="Upload digitized copies of official documents."
              avatar={<CloudUpload sx={{ color: '#0071E3' }} />}
            />
            <CardBody>
              <Stack spacing={3}>
                <Autocomplete
                  options={DOCUMENT_TYPES}
                  value={selectedType}
                  onChange={(e, val) => setSelectedType(val)}
                  renderInput={(params) => (
                    <TextField 
                      {...params} 
                      label="Select Document Type" 
                      sx={fieldStyle}
                    />
                  )}
                  getOptionLabel={(option) => option.replace("_", " ").toUpperCase()}
                />

                <Box
                  sx={{
                    border: '2px dashed #E5E5E5',
                    borderRadius: '16px',
                    p: 4,
                    textAlign: 'center',
                    cursor: 'pointer',
                    bgcolor: file ? 'rgba(0, 113, 227, 0.03)' : 'transparent',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      borderColor: '#0071E3',
                      bgcolor: 'rgba(0, 113, 227, 0.05)',
                    }
                  }}
                  component="label"
                >
                  <input 
                    type="file" 
                    hidden 
                    accept=".jpg,.jpeg,.png,.pdf" 
                    onChange={(e) => setFile(e.target.files[0])} 
                  />
                  <FilePresent sx={{ fontSize: 32, mb: 1, color: file ? '#0071E3' : '#8E8E93' }} />
                  <Typography variant="body2" sx={{ fontWeight: 600, color: file ? '#1D1D1F' : '#6E6E73' }}>
                    {file ? file.name : "Select File"}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    JPG, PNG or PDF (Max 5MB)
                  </Typography>
                </Box>

                <Button 
                  fullWidth
                  variant="contained" 
                  onClick={handleUpload} 
                  disabled={uploading || !file || !selectedType}
                  startIcon={uploading ? <CircularProgress size={20} color="inherit" /> : <CloudUpload />}
                  sx={{
                    bgcolor: "#0071E3",
                    borderRadius: '12px',
                    py: 1.5,
                    fontWeight: 700,
                    textTransform: 'none',
                    '&:hover': { bgcolor: "#0077ED" },
                  }}
                >
                  {uploading ? "Uploading..." : "Archive Document"}
                </Button>
              </Stack>
            </CardBody>
          </Card>
        </Grid>

        {/* Documents List */}
        <Grid item xs={12} lg={8}>
          <Card noPad sx={{ borderRadius: '16px', border: '1px solid #E5E5E5', overflow: 'hidden' }}>
            <CardHeader 
              title="Official Records" 
              subtitle="Recently modified organizational assets."
              avatar={<AutoAwesome sx={{ color: '#0071E3' }} />}
              sx={{ p: 3, borderBottom: '1px solid #F5F5F7' }}
            />
            <Box sx={{ p: 1 }}>
              {documents.length === 0 ? (
                <Box sx={{ py: 8 }}>
                  <EmptyState
                    icon={<InsertDriveFile sx={{ fontSize: 48, color: '#E5E5E5' }} />}
                    title="No Documents Found"
                    description="This user doesn't have any archived documents yet."
                  />
                </Box>
              ) : (
                <List sx={{ p: 0 }}>
                  {documents.map((doc, index) => {
                    const lower = doc.document.toLowerCase();
                    let avatarIcon;

                    if (lower.endsWith(".jpg") || lower.endsWith(".jpeg") || lower.endsWith(".png")) {
                      avatarIcon = (
                        <Avatar 
                          src={doc.document} 
                          variant="rounded" 
                          sx={{ width: 44, height: 44, border: '1px solid #E5E5E5' }} 
                        />
                      );
                    } else if (lower.endsWith(".pdf")) {
                      avatarIcon = (
                        <Avatar sx={{ width: 44, height: 44, bgcolor: "#FFF1F0", color: "#FF3B30", borderRadius: '10px' }}>
                          <PictureAsPdf />
                        </Avatar>
                      );
                    } else {
                      avatarIcon = (
                        <Avatar sx={{ width: 44, height: 44, bgcolor: "#F5F5F7", color: "#8E8E93", borderRadius: '10px' }}>
                          <InsertDriveFile />
                        </Avatar>
                      );
                    }

                    return (
                      <React.Fragment key={doc.id}>
                        <ListItem
                          sx={{ 
                            px: 3, 
                            py: 2, 
                            borderRadius: '12px',
                            transition: 'all 0.2s ease',
                            '&:hover': { bgcolor: "#F5F5F7" } 
                          }}
                        >
                          <ListItemAvatar sx={{ minWidth: 64 }}>{avatarIcon}</ListItemAvatar>
                          <ListItemText
                            primary={
                              <Typography sx={{ fontWeight: 600, color: '#1D1D1F', fontSize: '0.95rem' }}>
                                {doc.type.replace("_", " ").toUpperCase()}
                              </Typography>
                            }
                            secondary={
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                                <Typography variant="caption" sx={{ color: '#8E8E93' }}>
                                  Uploaded {new Date(doc.createdAt).toLocaleDateString()}
                                </Typography>
                                <Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: '#E5E5E5' }} />
                                <Typography variant="caption" sx={{ color: '#8E8E93', fontWeight: 500 }}>
                                  Verified Storage
                                </Typography>
                              </Box>
                            }
                          />
                          <ListItemSecondaryAction>
                            <Stack direction="row" spacing={0.5}>
                              <Tooltip title="Preview Content">
                                <IconButton 
                                  size="small"
                                  onClick={() => setPreviewDoc(doc.document)}
                                  sx={{ color: '#0071E3', '&:hover': { bgcolor: 'rgba(0,113,227,0.1)' } }}
                                >
                                  <Visibility fontSize="small" />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Download Original">
                                <IconButton 
                                  size="small"
                                  onClick={() => handleDownload(doc.document)}
                                  sx={{ color: '#16A34A', '&:hover': { bgcolor: 'rgba(22,163,74,0.1)' } }}
                                >
                                  <Download fontSize="small" />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Delete Permanently">
                                <IconButton 
                                  size="small"
                                  onClick={() => handleOpen(doc?.id)}
                                  sx={{ color: '#FF3B30', '&:hover': { bgcolor: 'rgba(255,59,48,0.1)' } }}
                                >
                                  <Delete fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </ListItemSecondaryAction>
                        </ListItem>
                        {index < documents.length - 1 && <Divider variant="inset" sx={{ ml: '72px' }} />}
                      </React.Fragment>
                    );
                  })}
                </List>
              )}
            </Box>
          </Card>
        </Grid>
      </Grid>

      {/* Delete Confirmation */}
      <Dialog 
        open={open} 
        onClose={handleClose}
        PaperProps={{ sx: { borderRadius: '20px', p: 1, maxWidth: 400 } }}
      >
        <DialogTitle sx={{ fontWeight: 700 }}>Confirm Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: '#1D1D1F' }}>
            Are you sure you want to permanently erase this document? This record will be removed from employee archives.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button 
            fullWidth
            onClick={handleClose} 
            sx={{ color: '#6E6E73', fontWeight: 600, textTransform: 'none' }}
          >
            Cancel
          </Button>
          <Button 
            fullWidth
            onClick={handleConfirmDelete} 
            variant="contained"
            sx={{ 
              bgcolor: "#FF3B30", 
              borderRadius: '10px', 
              textTransform: 'none',
              fontWeight: 700,
              "&:hover": { bgcolor: "#E03126" } 
            }}
          >
            Delete Asset
          </Button>
        </DialogActions>
      </Dialog>

      {/* Premium Preview Modal */}
      <Modal 
        open={Boolean(previewDoc)} 
        onClose={() => setPreviewDoc(null)}
        closeAfterTransition
      >
        <Fade in={Boolean(previewDoc)}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: { xs: "95%", md: "80%" },
              maxHeight: "90vh",
              bgcolor: "background.paper",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              p: 0,
              overflow: "hidden",
              borderRadius: '24px',
              border: '1px solid #E5E5E5'
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, py: 2, borderBottom: '1px solid #F5F5F7' }}>
              <Typography sx={{ fontWeight: 700, color: '#1D1D1F' }}>Document Preview</Typography>
              <IconButton onClick={() => setPreviewDoc(null)} sx={{ color: '#8E8E93' }}>
                <Close />
              </IconButton>
            </Box>

            <Box sx={{ p: 2, bgcolor: '#FBFBFC', height: '100%', overflowY: 'auto' }}>
              {previewDoc?.toLowerCase().endsWith(".pdf") ? (
                <iframe src={previewDoc} style={{ width: "100%", height: "70vh", border: 'none' }} title="PDF Preview" />
              ) : (
                <img src={previewDoc} alt="preview" style={{ width: "100%", maxHeight: "70vh", objectFit: "contain", borderRadius: '12px' }} />
              )}
            </Box>
          </Box>
        </Fade>
      </Modal>
    </PageShell>
  );
};

export default UserDocumentsPage;
