import React, { useRef, useEffect } from "react";
import {
  Box,
  IconButton,
  Tooltip,
  Divider,
  Select,
  MenuItem,
  TextField,
  InputAdornment,
} from "@mui/material";
import {
  FormatBold,
  FormatItalic,
  FormatUnderlined,
  FormatClear,
  FormatColorText,
  FormatColorFill,
  FormatAlignLeft,
  FormatAlignCenter,
  FormatAlignRight,
  FormatAlignJustify,
  FormatListBulleted,
  FormatListNumbered,
  Undo,
  Redo,
  FormatIndentIncrease,
  FormatIndentDecrease,
} from "@mui/icons-material";
import { updateNoteAction } from "../../Redux/Action/noteActions";
import { useDispatch } from "react-redux";

const fontSizes = [1, 2, 3, 4, 5, 6, 7];
const fontFamilies = ["Arial", "Courier New", "Georgia", "Times New Roman", "Verdana"];

const RichTextEditor = ({ value, onChange, isedit, title }) => {
  const editorRef = useRef(null);
  const dispatch = useDispatch()

  const exec = (cmd, val = null) => {
    document.execCommand(cmd, false, val);
    editorRef.current?.focus();
  };

  const handleInput = () => {
    onChange?.(editorRef.current.innerHTML);
    if (isedit) {
      dispatch(updateNoteAction({
        id: isedit?.note?.id,

        data: {
          title,
          content: editorRef?.current?.innerHTML
        }
      }));
    }
  };

  const setFont = (e) => exec("fontName", e.target.value);
  const setFontSize = (e) => exec("fontSize", e.target.value);

  useEffect(() => {
    const editor = editorRef.current;
    const resetOnEnter = (e) => {
      if (e.key === "Enter") {
        // Optional: Reset colors on new line
        exec("foreColor", "#000000");
        exec("hiliteColor", "#ffffff");
      }
    };
    editor?.addEventListener("keydown", resetOnEnter);
    return () => editor?.removeEventListener("keydown", resetOnEnter);
  }, []);

  useEffect(() => {
    if (editorRef.current && value !== editorRef.current.innerHTML) {
      editorRef.current.innerHTML = value || "";
    }
  }, [value]);

  return (
    <Box>
      {/* Toolbar */}
      <Box display="flex" flexWrap="wrap" alignItems="center" gap={1} mb={1} sx={{ backgroundColor: "white", p: 2, borderRadius: "7px" }}>
        <Tooltip title="Font">
          <Select defaultValue="Arial" size="small" onChange={setFont}>
            {fontFamilies.map((font) => (
              <MenuItem key={font} value={font}>
                {font}
              </MenuItem>
            ))}
          </Select>
        </Tooltip>
        <Tooltip title="Size">
          <Select defaultValue={3} size="small" onChange={setFontSize}>
            {fontSizes.map((size) => (
              <MenuItem key={size} value={size}>
                {size}
              </MenuItem>
            ))}
          </Select>
        </Tooltip>
        <Tooltip title="Bold">
          <IconButton onClick={() => exec("bold")}><FormatBold /></IconButton>
        </Tooltip>
        <Tooltip title="Italic">
          <IconButton onClick={() => exec("italic")}><FormatItalic /></IconButton>
        </Tooltip>
        <Tooltip title="Underline">
          <IconButton onClick={() => exec("underline")}><FormatUnderlined /></IconButton>
        </Tooltip>
        <Tooltip title="Text Color">
          <TextField
            type="color"
            size="small"
            onChange={(e) => exec("foreColor", e.target.value)}
            InputProps={{ startAdornment: <InputAdornment position="start"><FormatColorText /></InputAdornment> }}
            sx={{ width: 120 }}
          />
        </Tooltip>
        <Tooltip title="Background">
          <TextField
            type="color"
            size="small"
            onChange={(e) => exec("hiliteColor", e.target.value)}
            InputProps={{ startAdornment: <InputAdornment position="start"><FormatColorFill /></InputAdornment> }}
            sx={{ width: 120 }}
          />
        </Tooltip>
        <Tooltip title="Clear Format">
          <IconButton onClick={() => exec("removeFormat")}><FormatClear /></IconButton>
        </Tooltip>
        <Divider orientation="vertical" flexItem />

        <Tooltip title="Align Left">
          <IconButton onClick={() => exec("justifyLeft")}><FormatAlignLeft /></IconButton>
        </Tooltip>
        <Tooltip title="Align Center">
          <IconButton onClick={() => exec("justifyCenter")}><FormatAlignCenter /></IconButton>
        </Tooltip>
        <Tooltip title="Align Right">
          <IconButton onClick={() => exec("justifyRight")}><FormatAlignRight /></IconButton>
        </Tooltip>
        <Tooltip title="Justify">
          <IconButton onClick={() => exec("justifyFull")}><FormatAlignJustify /></IconButton>
        </Tooltip>
        <Divider orientation="vertical" flexItem />
        <Tooltip title="Bullet List">
          <IconButton onClick={() => exec("insertUnorderedList")}><FormatListBulleted /></IconButton>
        </Tooltip>
        <Tooltip title="Number List">
          <IconButton onClick={() => exec("insertOrderedList")}><FormatListNumbered /></IconButton>
        </Tooltip>
        <Tooltip title="Indent">
          <IconButton onClick={() => exec("indent")}><FormatIndentIncrease /></IconButton>
        </Tooltip>
        <Tooltip title="Outdent">
          <IconButton onClick={() => exec("outdent")}><FormatIndentDecrease /></IconButton>
        </Tooltip>
        <Divider orientation="vertical" flexItem />
        <Tooltip title="Undo">
          <IconButton onClick={() => exec("undo")}><Undo /></IconButton>
        </Tooltip>
        <Tooltip title="Redo">
          <IconButton onClick={() => exec("redo")}><Redo /></IconButton>
        </Tooltip>
      </Box>

      {/* Editor Area */}
      <Box
        ref={editorRef}
        onInput={handleInput}
        contentEditable
        suppressContentEditableWarning
        sx={{
          border: "1px solid #ccc",
          borderRadius: 2,
          padding: 2,
          minHeight: 200,
          backgroundColor: "#fff",
          lineHeight: 1.6,
          fontSize: 16,
          overflowY: "auto",
        }}
      />
    </Box>
  );
};

export default RichTextEditor;


