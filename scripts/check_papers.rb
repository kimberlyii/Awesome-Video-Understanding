#!/usr/bin/env ruby
# frozen_string_literal: true

require "json"
require "yaml"

root = File.expand_path("..", __dir__)
index = File.read(File.join(root, "PAPERS.md"))
topics = YAML.safe_load(File.read(File.join(root, "site/topics.yml")))
papers = []
section = nil
index.each_line.with_index(1) do |line, number|
  if line.start_with?("## ")
    section = line.delete_prefix("## ").strip
    next
  end
  next unless line.start_with?("|") && !line.start_with?("| Month |", "|---")

  row = line.match(%r{^\| (\d{4}/(?:0[1-9]|1[0-2])) \| \*\*\[([^\]]+)\]\((https://[^)]+)\)\*\*<br>[^|]+ \|$})
  abort "Malformed entry in PAPERS.md at line #{number}." unless row

  date, title, url = row.captures
  year = date[0, 4]
  expected = ("2019".."2022").cover?(year) ? "Foundations: 2019–2022" : year
  abort "#{title} belongs in #{expected}." unless section == expected
  id = url[%r{arxiv\.org/(?:abs|pdf)/(\d{4}\.\d{4,5})}, 1]
  tags = topics.delete(id || url)
  allowed = %w[models long agents stream training bench time]
  abort "Check topics for #{title}." unless tags.is_a?(Array) && !tags.empty? && (tags - allowed).empty?
  info = line.split("<br>", 2).last.split(/　| · \[Project\]| \|/).first.strip
  code = line[%r{\]\((https://github\.com/[^)]+)\)}, 1]
  project = line[%r{\[Project\]\((https://[^)]+)\)}, 1]
  papers << { date: date, title: title, url: url, focus: info, tags: tags, code: code, project: project }.compact
end

abort "Expected at least 100 papers, found #{papers.length}." if papers.length < 100
dates = papers.map { |paper| paper[:date] }
abort "Paper index is not sorted newest first." unless dates == dates.sort.reverse

abort "Unused topic entries: #{topics.keys.join(', ')}" unless topics.empty?

[:title, :url].each do |key|
  groups = papers.group_by do |paper|
    value = paper[key].strip.downcase
    key == :url ? (value[%r{arxiv\.org/(?:abs|pdf)/(\d{4}\.\d{4,5})}, 1] || value) : value
  end
  duplicates = groups.select { |_, group| group.size > 1 }.keys
  abort "Duplicate #{key}: #{duplicates.join(', ')}" unless duplicates.empty?
end

%w[README.md README_zh-CN.md].each do |file|
  guide = File.read(File.join(root, file))
  count = papers.length
  unless guide.include?("badge/papers-#{count}-") && guide.include?(%Q(alt="#{count} papers"))
    abort "Update the paper count in #{file}."
  end
end

data = "/* Generated from PAPERS.md and site/topics.yml. */\nconst papers = [\n" +
       papers.map { |paper| "  " + JSON.generate(paper) }.join(",\n") + "\n];\n"
path = File.join(root, "site/papers.js")
if ARGV.include?("--build")
  File.write(path, data)
elsif !File.exist?(path) || File.read(path) != data
  abort "Rebuild the website data with ruby scripts/check_papers.rb --build."
end

puts "Paper index OK: #{papers.length} entries, newest first, no duplicate titles or sources."
