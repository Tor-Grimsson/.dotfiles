return {
  "akinsho/bufferline.nvim",
  enabled = false, -- replaced 2026-11-14 (neo-tree.lua / tabby.lua)
  dependencies = { "nvim-tree/nvim-web-devicons" },
  version = "*",
  opts = {
    options = {
      mode = "tabs",
      -- show :BufferLineTabRename names; tabs mode otherwise shows only the file name
      name_formatter = function(buf)
        local ok, name = pcall(vim.api.nvim_tabpage_get_var, buf.tabnr, "name")
        if ok then return name end
      end,
    },
  },
}
