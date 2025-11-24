import Example from '../models/Example.js';

// Get all examples
export const getExamples = async (req, res) => {
  try {
    const examples = await Example.find().sort({ createdAt: -1 });
    res.json(examples);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single example
export const getExample = async (req, res) => {
  try {
    const example = await Example.findById(req.params.id);
    if (!example) {
      return res.status(404).json({ error: 'Example not found' });
    }
    res.json(example);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create example
export const createExample = async (req, res) => {
  try {
    const example = new Example(req.body);
    const savedExample = await example.save();
    res.status(201).json(savedExample);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update example
export const updateExample = async (req, res) => {
  try {
    const example = await Example.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!example) {
      return res.status(404).json({ error: 'Example not found' });
    }
    res.json(example);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete example
export const deleteExample = async (req, res) => {
  try {
    const example = await Example.findByIdAndDelete(req.params.id);
    if (!example) {
      return res.status(404).json({ error: 'Example not found' });
    }
    res.json({ message: 'Example deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
