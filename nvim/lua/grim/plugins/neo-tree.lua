-- neo-tree — the file tree (replaced nvim-tree 2026-11-14). Same <leader>e keys.
-- Open at a path: :Neotree dir=~/some/path (Tab completes the path).
return {
  "nvim-neo-tree/neo-tree.nvim",
  branch = "v3.x",
  dependencies = {
    "nvim-lua/plenary.nvim",
    "MunifTanjim/nui.nvim",
    "nvim-tree/nvim-web-devicons",
  },
  lazy = false, -- owns `nvim <dir>` (hijacks netrw)
  config = function()
    require("neo-tree").setup({
      -- files / open buffers / git changes icons in the tree's bottom bar, so the
      -- top row stays blank like every other window (the gap under the tab line)
      source_selector = {
        winbar = false,
        statusline = true,
        sources = {
          { source = "filesystem", display_name = "\239\129\187" }, -- nerd-font folder, file and git glyphs (byte escapes: the editor strips raw glyphs)
          { source = "buffers", display_name = "\239\133\156" },
          { source = "git_status", display_name = "\238\156\165" },
        },
        tabs_layout = "equal",
        content_layout = "center",
        separator = { left = "", right = "" },
        highlight_tab = "NeoTreeDimText",
        highlight_tab_active = "NeoTreeRootName",
        highlight_background = "NeoTreeNormal",
        highlight_separator = "NeoTreeNormal",
        highlight_separator_active = "NeoTreeNormal",
      },
      -- left gap: plain indent padding; wider indents, space after icons
      default_component_configs = {
        indent = { padding = 2, indent_size = 3 },
        icon = { padding = "  " },
      },
      filesystem = {
        hijack_netrw_behavior = "open_current",
        -- dotfiles + gitignored hidden, shown as "(N hidden items)"; H toggles them
        filtered_items = {
          hide_dotfiles = true,
          hide_gitignored = true,
          never_show = { ".DS_Store" },
        },
      },
      window = {
        width = 30,
        mappings = {
          ["<C-t>"] = "open_tabnew", -- file in a new tab
          ["-"] = "navigate_up", -- top up one folder
          ["<C-]>"] = "set_root", -- top = folder under cursor
        },
      },
    })

    -- same flat background as everything else; only the drag line between
    -- tree and editor is drawn, in the theme's separator colour
    local function separator()
      local sep = vim.api.nvim_get_hl(0, { name = "WinSeparator", link = false }).fg
      vim.api.nvim_set_hl(0, "NeoTreeWinSeparator", { fg = sep })
    end
    separator()
    vim.api.nvim_create_autocmd("ColorScheme", { callback = separator })

    local function fs_state() return require("neo-tree.sources.manager").get_state("filesystem") end
    local keymap = vim.keymap
    keymap.set("n", "<leader>ee", "<cmd>Neotree toggle<CR>", { desc = "Toggle file explorer" })
    keymap.set("n", "<leader>ef", "<cmd>Neotree toggle reveal<CR>", { desc = "Toggle file explorer on current file" })
    keymap.set("n", "<leader>eo", function()
      vim.ui.input({ prompt = "Open tree at: ", default = vim.fn.getcwd() .. "/", completion = "dir" }, function(path)
        if path and path ~= "" then vim.cmd("Neotree dir=" .. vim.fn.fnameescape(vim.fn.expand(path))) end
      end)
    end, { desc = "Open file explorer at a typed path" })
    keymap.set("n", "<leader>ec", function()
      local state = fs_state()
      if state.tree then require("neo-tree.sources.filesystem.commands").close_all_nodes(state) end
    end, { desc = "Collapse file explorer" })
    keymap.set("n", "<leader>er", function()
      require("neo-tree.sources.manager").refresh("filesystem")
    end, { desc = "Refresh file explorer" })
  end,
}
