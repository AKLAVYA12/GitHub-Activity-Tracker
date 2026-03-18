const { addRepo, getRepos } = require("../services/repoService");

const createRepo = async (req, res) => {
  try {
    const { owner, repo } = req.body;

    if (!owner || !repo) {
      return res.status(400).json({
        message: "owner and repo are required",
      });
    }

    const trackedRepo = await addRepo({ owner, repo });

    res.status(201).json(trackedRepo);
  } catch (error) {
    res.status(500).json({
      message: error.message || "Failed to add repo",
    });
  }
};

const listRepos = async (req, res) => {
  try {
    const repos = await getRepos();
    res.json(repos);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch repos",
    });
  }
};

module.exports = {
  createRepo,
  listRepos,
};
