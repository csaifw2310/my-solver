import Portfolio from '../models/Portfolio.js';

export const getPortfolio = async (req, res) => {
  try {
    const { category, featured } = req.query;

    let query = {};
    if (category) {
      query.category = category;
    }
    if (featured === 'true') {
      query.featured = true;
    }

    const portfolio = await Portfolio.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: portfolio.length,
      data: portfolio,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getPortfolioById = async (req, res) => {
  try {
    const project = await Portfolio.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    res.status(200).json({
      success: true,
      data: project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const createPortfolioItem = async (req, res) => {
  try {
    const { title, description, image, link, category, client, technologies, year } = req.body;

    if (!title || !description || !image || !link || !category || !year) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    const project = await Portfolio.create({
      title,
      description,
      image,
      link,
      category,
      client: client || '',
      technologies: technologies || [],
      year,
    });

    res.status(201).json({
      success: true,
      message: 'Portfolio item created successfully',
      data: project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updatePortfolioItem = async (req, res) => {
  try {
    const project = await Portfolio.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Portfolio item updated successfully',
      data: project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deletePortfolioItem = async (req, res) => {
  try {
    const project = await Portfolio.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Portfolio item deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
