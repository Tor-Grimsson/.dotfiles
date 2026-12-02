-- tabby — the tab line (replaced bufferline 2026-11-14).
-- Same look as the tmux window list: " 1:name ", current tab a solid block,
-- the rest coloured text. Colours are read from the kol-theme tmux.conf
-- (window-status-style / window-status-current-style), so they follow `kol-theme`.
-- Tab label = the tab's folder; rename: :Tabby rename_tab <name>
local function tmux_colors()
  local c = { text = "#ffaf00", cur_bg = "#ffaf00", cur_fg = "#1d2021" } -- gruvbox fallback
  local ok, lines = pcall(vim.fn.readfile, vim.fn.expand("~/.config/kol-theme/current/tmux.conf"))
  if ok then
    for _, l in ipairs(lines) do
      local fg = l:match('window%-status%-style%s+"fg=(#%x+)')
      if fg then c.text = fg end
      local bg, cfg = l:match('window%-status%-current%-style%s+"bg=(#%x+),fg=(#%x+)')
      if bg then c.cur_bg, c.cur_fg = bg, cfg end
    end
  end
  return c
end

-- The terminal's background (nvim is transparent, so Normal has none): read
-- from the kol-theme colors.json so it follows `kol-theme`.
local function term_bg()
  local ok, data = pcall(function()
    return vim.json.decode(table.concat(vim.fn.readfile(vim.fn.expand("~/.config/kol-theme/current/colors.json")), "\n"))
  end)
  if ok and type(data) == "table" and data.bgRgb then
    local r, g, b = data.bgRgb:match("(%d+),%s*(%d+),%s*(%d+)")
    if r then return tonumber(r) * 65536 + tonumber(g) * 256 + tonumber(b) end
  end
  return 0x1d1f20
end

return {
  "nanozuki/tabby.nvim",
  event = "VimEnter",
  config = function()
    vim.o.showtabline = 2
    -- a blank row under the tab line in every window, like tmux's empty second
    -- status row (status 2, status-format[1] ""); neo-tree included (its icons are in its bottom bar)
    vim.o.winbar = " "
    local function blank_winbar()
      vim.api.nvim_set_hl(0, "WinBar", {})
      vim.api.nvim_set_hl(0, "WinBarNC", {})
    end
    blank_winbar()
    vim.api.nvim_create_autocmd("ColorScheme", { callback = blank_winbar })
    local c = tmux_colors()
    local bar_bg = string.format("#%06x", term_bg())
    local fill = { fg = c.text, bg = bar_bg }
    local current = { fg = c.cur_fg, bg = c.cur_bg, style = "bold" }
    local other = { fg = c.text, bg = bar_bg }

    require("tabby").setup({
      line = function(line)
        return {
          { "  ", hl = fill }, -- left margin (tmux shows "mbp " here)
          line.tabs().foreach(function(tab)
            return {
              -- " 1: name ": file-type icon of the tab's current file; click to switch
              {
                " " .. tab.number() .. ": " .. ((tab.current_win().file_icon() or "") .. " "):gsub("^%s+", "") .. tab.name() .. " ",
                hl = tab.is_current() and current or other,
                click = { "to_tab", tab.id },
              },
              { "  ", hl = fill }, -- gap between tabs
            }
          end),
          hl = fill,
        }
      end,
      -- unnamed tab = the tab's folder, like tmux ("1:dotfiles"); :Tabby rename_tab overrides
      option = {
        tab_name = {
          name_fallback = function(tabid)
            return vim.fn.fnamemodify(vim.fn.getcwd(-1, vim.api.nvim_tabpage_get_number(tabid)), ":t")
          end,
        },
      },
    })
  end,
}
