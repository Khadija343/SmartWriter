const Note = require("../models/Note");
// CREATE NOTE
const createNote = async (req, res) => {

  try {

    const { title, content } = req.body;

    const note = await Note.create({
      user: req.user._id,
      title,
      content,
    });

    res.status(201).json(note);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


// GET USER NOTES
const getNotes = async (req, res) => {

  try {

    const notes = await Note.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.json(notes);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};



// DELETE NOTE
const deleteNote = async (req, res) => {

  try {

    const note = await Note.findById(
      req.params.id
    );

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    // SECURITY CHECK
    if (
      note.user.toString() !==
      req.user._id.toString()
    ) {

      return res.status(401).json({
        message: "Not authorized",
      });
    }

    await note.deleteOne();

    res.json({
      message: "Note deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE NOTE
const updateNote = async (req, res) => {

  try {

    const { title, content } = req.body;

    const note = await Note.findById(
      req.params.id
    );

    // CHECK NOTE EXISTS
    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    // SECURITY CHECK
    if (
      note.user.toString() !==
      req.user._id.toString()
    ) {

      return res.status(401).json({
        message: "Not authorized",
      });
    }

    // UPDATE NOTE
    note.title = title || note.title;

    note.content =
      content || note.content;

    const updatedNote = await note.save();

    res.json(updatedNote);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};
//Note Toggle
const toggleFavorite = async (req, res) => {
  try {

    const note = await Note.findById(
      req.params.id
    );

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    if (
      note.user.toString() !==
      req.user._id.toString()
    ) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    note.favorite = !note.favorite;

    const updatedNote =
      await note.save();

    res.json(updatedNote);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createNote,
  getNotes,
  deleteNote,
  updateNote,
  toggleFavorite,
};