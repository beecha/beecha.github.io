<#
Blocks Edit/Write to index.html if the incoming content contains a phone-number-like
pattern. Enforces the privacy rule documented in CLAUDE.md — email + GitHub link only.
#>

$inputJson = [Console]::In.ReadToEnd()
$data = $inputJson | ConvertFrom-Json

$filePath = $data.tool_input.file_path
if (-not $filePath -or $filePath -notlike "*index.html*") {
	exit 0
}

$candidateText = @($data.tool_input.content, $data.tool_input.new_string) -join "`n"
$phonePattern = '\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}'

if ($candidateText -match $phonePattern) {
	$result = @{
		decision = "block"
		reason   = "Blocked: index.html would contain a phone-number-like pattern. This site must never expose a phone number publicly (see CLAUDE.md) — email and GitHub link only."
	}
	$result | ConvertTo-Json -Compress
	exit 0
}

exit 0
