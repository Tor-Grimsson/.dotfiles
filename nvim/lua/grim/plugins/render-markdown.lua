return {
  "MeanderingProgrammer/render-markdown.nvim",
  ft = "markdown",
  dependencies = { "nvim-treesitter/nvim-treesitter", "nvim-tree/nvim-web-devicons" },
  keys = {
    { "<leader>mr", "<cmd>RenderMarkdown buf_toggle<CR>", desc = "Markdown: toggle render (this buffer)" },
  },
  opts = {},
}
