param(
    [Parameter(Mandatory = $true)]
    [string]$OutDir
)

$ErrorActionPreference = 'Stop'

function Rgb([int]$r, [int]$g, [int]$b) {
    return $r + ($g -shl 8) + ($b -shl 16)
}

$Red = Rgb 215 0 15
$Black = Rgb 17 17 17
$DarkGray = Rgb 65 65 65
$MidGray = Rgb 115 115 115
$Gray = Rgb 220 220 220
$LightGray = Rgb 245 245 245
$PaleRed = Rgb 255 245 245
$White = Rgb 255 255 255

$msoShapeRectangle = 1
$msoShapeRoundedRectangle = 5
$msoShapeOval = 9
$msoShapeTrapezoid = 3
$msoTextOrientationHorizontal = 1
$ppLayoutBlank = 12
$ppSaveAsOpenXMLPresentation = 24

function Add-Box($slide, [int]$shapeType, [double]$x, [double]$y, [double]$w, [double]$h, [int]$fill, [int]$line = $fill, [double]$weight = 0.75) {
    $shape = $slide.Shapes.AddShape($shapeType, $x, $y, $w, $h)
    $shape.Fill.ForeColor.RGB = $fill
    $shape.Line.ForeColor.RGB = $line
    $shape.Line.Weight = $weight
    return $shape
}

function Add-Line($slide, [double]$x1, [double]$y1, [double]$x2, [double]$y2, [int]$color, [double]$weight = 1.0) {
    $shape = $slide.Shapes.AddLine($x1, $y1, $x2, $y2)
    $shape.Line.ForeColor.RGB = $color
    $shape.Line.Weight = $weight
    return $shape
}

function Add-Label($slide, [string]$text, [double]$x, [double]$y, [double]$w, [double]$h, [double]$size = 16, [int]$color = $Black, [bool]$bold = $false, [int]$align = 1) {
    $shape = $slide.Shapes.AddTextbox($msoTextOrientationHorizontal, $x, $y, $w, $h)
    $shape.TextFrame.MarginLeft = 0
    $shape.TextFrame.MarginRight = 0
    $shape.TextFrame.MarginTop = 0
    $shape.TextFrame.MarginBottom = 0
    $shape.TextFrame.WordWrap = -1
    $range = $shape.TextFrame.TextRange
    $range.Text = $text
    $range.Font.Name = 'Microsoft YaHei'
    $range.Font.Size = $size
    $range.Font.Color.RGB = $color
    $range.Font.Bold = $(if ($bold) { -1 } else { 0 })
    $range.ParagraphFormat.Alignment = $align
    return $shape
}

function Add-Header($slide, [string]$title, [string]$tag) {
    Add-Box $slide $msoShapeRectangle 0 0 960 82 $Red $Red 0 | Out-Null
    Add-Label $slide $tag 44 18 170 18 10 $White $true 1 | Out-Null
    Add-Label $slide $title 44 42 760 30 22 $White $true 1 | Out-Null
}

function Add-Footer($slide, [string]$text, [int]$page) {
    Add-Label $slide $text 44 498 620 16 9 $MidGray $false 1 | Out-Null
    Add-Box $slide $msoShapeRectangle 814 507 40 1.5 $Red $Red 0 | Out-Null
    Add-Label $slide ("D{0:00}" -f $page) 866 498 42 16 9 $MidGray $false 3 | Out-Null
}

function Add-KpiCard($slide, [double]$x, [double]$y, [string]$label, [string]$value, [string]$delta, [bool]$active) {
    $line = $(if ($active) { $Red } else { $Gray })
    $fill = $(if ($active) { $PaleRed } else { $White })
    Add-Box $slide $msoShapeRoundedRectangle $x $y 190 116 $fill $line 0.9 | Out-Null
    Add-Label $slide $label ($x + 18) ($y + 17) 150 18 12 $(if ($active) { $Red } else { $DarkGray }) $true 1 | Out-Null
    Add-Label $slide $value ($x + 18) ($y + 45) 150 34 25 $Black $true 1 | Out-Null
    Add-Label $slide $delta ($x + 18) ($y + 86) 150 16 10 $(if ($active) { $Red } else { $MidGray }) $false 1 | Out-Null
}

function Add-Note($slide, [double]$x, [double]$y, [string]$no, [string]$title, [string]$body) {
    Add-Label $slide $no $x $y 30 18 12 $Red $true 1 | Out-Null
    Add-Label $slide $title ($x + 38) $y 230 18 12 $Black $true 1 | Out-Null
    Add-Label $slide $body ($x + 38) ($y + 22) 245 34 10 $MidGray $false 1 | Out-Null
}

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
$ppt = New-Object -ComObject PowerPoint.Application
$ppt.Visible = -1
$deck = $ppt.Presentations.Add()
$deck.PageSetup.SlideWidth = 960
$deck.PageSetup.SlideHeight = 540

try {
    # D01: KPI overview
    $slide = $deck.Slides.Add(1, $ppLayoutBlank)
    Add-Header $slide 'Start with the key result, then explain the drivers' 'D01 / KPI OVERVIEW'
    Add-KpiCard $slide 52 140 'Trading volume' '248M' 'MoM +18.6%' $true
    Add-KpiCard $slide 272 140 'Active clients' '187K' 'Net +21K' $false
    Add-KpiCard $slide 492 140 'Success rate' '96.8%' 'Above target' $false
    Add-KpiCard $slide 712 140 'Avg. order' '1,326' 'MoM +7.4%' $false
    Add-Label $slide 'Reading logic' 60 306 150 22 17 $Black $true 1 | Out-Null
    Add-Box $slide $msoShapeRectangle 60 334 42 2.5 $Red $Red 0 | Out-Null
    Add-Note $slide 60 372 '01' 'Scale improved first' 'Use the first card for the main result; secondary KPIs support the story.'
    Add-Note $slide 358 372 '02' 'Efficiency stayed stable' 'Keep the body concise and reserve red for the core emphasis.'
    Add-Note $slide 656 372 '03' 'Next page explains why' 'A data page should naturally lead to breakdown or action.'
    Add-Footer $slide 'Use for KPI summary, project milestone, operation review opening.' 1

    # D02: trend chart
    $slide = $deck.Slides.Add(2, $ppLayoutBlank)
    Add-Header $slide 'Trend pages should make the turning point obvious' 'D02 / TREND'
    $x0 = 86; $y0 = 380; $chartW = 610; $chartH = 220
    for ($i = 0; $i -le 4; $i++) {
        $y = $y0 - ($i * 55)
        Add-Line $slide $x0 $y ($x0 + $chartW) $y $Gray 0.6 | Out-Null
        Add-Label $slide "$($i * 30)" 44 ($y - 7) 30 15 9 $MidGray $false 3 | Out-Null
    }
    $values = @(48, 61, 58, 74, 86, 104)
    $months = @('Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun')
    $points = @()
    for ($i = 0; $i -lt $values.Count; $i++) {
        $x = $x0 + ($i * ($chartW / 5))
        $y = $y0 - (($values[$i] / 120) * $chartH)
        $points += ,@($x, $y)
        Add-Label $slide $months[$i] ($x - 18) 398 36 15 9 $MidGray $false 2 | Out-Null
    }
    for ($i = 0; $i -lt ($points.Count - 1); $i++) {
        Add-Line $slide $points[$i][0] $points[$i][1] $points[$i + 1][0] $points[$i + 1][1] $Red 2.8 | Out-Null
    }
    foreach ($point in $points) {
        Add-Box $slide $msoShapeOval ($point[0] - 4.5) ($point[1] - 4.5) 9 9 $White $Red 1.5 | Out-Null
    }
    Add-Box $slide $msoShapeRoundedRectangle 735 188 150 190 $LightGray $Gray 0.8 | Out-Null
    Add-Label $slide 'Key reading' 758 214 110 22 16 $Black $true 1 | Out-Null
    Add-Box $slide $msoShapeRectangle 758 244 36 2.5 $Red $Red 0 | Out-Null
    Add-Label $slide 'The curve matters because it shows a sustained lift after April, not a single-month spike.' 758 276 104 70 12 $DarkGray $false 1 | Out-Null
    Add-Label $slide '+20.9%' 758 356 96 28 22 $Red $true 1 | Out-Null
    Add-Footer $slide 'Use for monthly operation, adoption trend, project effect tracking.' 2

    # D03: target achievement
    $slide = $deck.Slides.Add(3, $ppLayoutBlank)
    Add-Header $slide 'Target pages should show gap and confidence together' 'D03 / TARGET'
    Add-Box $slide $msoShapeRoundedRectangle 72 150 355 260 $White $Gray 0.8 | Out-Null
    Add-Label $slide 'Annual target completion' 102 180 200 22 16 $Black $true 1 | Out-Null
    Add-Label $slide '76%' 102 228 135 48 39 $Red $true 1 | Out-Null
    Add-Label $slide '7.6B completed / 10B target' 102 286 230 18 11 $MidGray $false 1 | Out-Null
    Add-Box $slide $msoShapeRectangle 102 338 260 12 $Gray $Gray 0 | Out-Null
    Add-Box $slide $msoShapeRectangle 102 338 198 12 $Red $Red 0 | Out-Null
    Add-Label $slide 'Remaining gap: 2.4B' 102 370 180 18 13 $Black $true 1 | Out-Null
    $quarters = @(
        @{ label = 'Q1'; actual = 1.8; target = 2.0 },
        @{ label = 'Q2'; actual = 2.4; target = 2.3 },
        @{ label = 'Q3E'; actual = 2.2; target = 2.7 },
        @{ label = 'Q4E'; actual = 1.2; target = 3.0 }
    )
    $baseX = 530; $baseY = 390
    foreach ($q in $quarters) {
        $idx = [array]::IndexOf($quarters, $q)
        $x = $baseX + ($idx * 78)
        Add-Box $slide $msoShapeRectangle $x ($baseY - ($q.target * 62)) 26 ($q.target * 62) $Gray $Gray 0 | Out-Null
        Add-Box $slide $msoShapeRectangle ($x + 31) ($baseY - ($q.actual * 62)) 26 ($q.actual * 62) $Red $Red 0 | Out-Null
        Add-Label $slide $q.label ($x - 3) 402 64 15 9 $MidGray $false 2 | Out-Null
    }
    Add-Label $slide 'Actual vs. target' 532 150 210 20 14 $Black $true 1 | Out-Null
    Add-Footer $slide 'Use for project progress, KPI health, milestone reporting.' 3

    # D04: bar comparison
    $slide = $deck.Slides.Add(4, $ppLayoutBlank)
    Add-Header $slide 'Ranking pages should explain priority, not only order' 'D04 / BAR COMPARISON'
    $items = @(
        @{ label = 'Trading system'; value = 42; color = $Red },
        @{ label = 'Fund advisory'; value = 27; color = $Black },
        @{ label = 'Cash account'; value = 18; color = Rgb 150 150 150 },
        @{ label = 'Member ops'; value = 9; color = Rgb 190 190 190 },
        @{ label = 'Partners'; value = 4; color = Rgb 220 220 220 }
    )
    for ($i = 0; $i -lt $items.Count; $i++) {
        $item = $items[$i]
        $y = 148 + ($i * 58)
        Add-Label $slide $item.label 74 ($y + 7) 125 18 11 $Black $true 1 | Out-Null
        Add-Box $slide $msoShapeRoundedRectangle 210 $y 420 28 $LightGray $LightGray 0 | Out-Null
        Add-Box $slide $msoShapeRoundedRectangle 210 $y (8.4 * $item.value) 28 $item.color $item.color 0 | Out-Null
        Add-Label $slide "$($item.value)%" 648 ($y + 6) 45 18 11 $Black $true 1 | Out-Null
    }
    Add-Box $slide $msoShapeRoundedRectangle 748 174 145 190 $LightGray $Gray 0.8 | Out-Null
    Add-Label $slide 'Rule' 772 202 80 22 16 $Black $true 1 | Out-Null
    Add-Box $slide $msoShapeRectangle 772 232 34 2.5 $Red $Red 0 | Out-Null
    Add-Label $slide 'Use red for the leading item; keep the rest neutral unless there is a second emphasis.' 772 264 92 72 11 $DarkGray $false 1 | Out-Null
    Add-Footer $slide 'Use for channel, product, department, region, solution comparison.' 4

    # D05: composition
    $slide = $deck.Slides.Add(5, $ppLayoutBlank)
    Add-Header $slide 'Separate major share from the long tail' 'D05 / COMPOSITION'
    $segments = @(
        @{ label = 'Core product'; pct = 51; color = $Red },
        @{ label = 'Cash mgmt.'; pct = 24; color = $Black },
        @{ label = 'Advisory'; pct = 17; color = Rgb 150 150 150 },
        @{ label = 'Other'; pct = 8; color = Rgb 220 220 220 }
    )
    $startX = 95; $barY = 220; $barW = 610; $currentX = $startX
    foreach ($segment in $segments) {
        $width = $barW * $segment.pct / 100
        Add-Box $slide $msoShapeRectangle $currentX $barY $width 54 $segment.color $White 0.5 | Out-Null
        if ($width -gt 70) {
            Add-Label $slide "$($segment.pct)%" ($currentX + 4) 237 ($width - 8) 20 14 $White $true 2 | Out-Null
        }
        $currentX += $width
    }
    for ($i = 0; $i -lt $segments.Count; $i++) {
        $segment = $segments[$i]
        $x = 120 + (($i % 2) * 330)
        $y = 330 + ([math]::Floor($i / 2) * 42)
        Add-Box $slide $msoShapeRectangle $x $y 16 16 $segment.color $segment.color 0 | Out-Null
        Add-Label $slide "$($segment.label)  $($segment.pct)%" ($x + 28) ($y - 1) 190 18 11 $Black $false 1 | Out-Null
    }
    Add-Label $slide 'Use stacked bars when structure comparison is more important than the exact shape of a pie.' 120 424 610 20 13 $Black $true 1 | Out-Null
    Add-Footer $slide 'Use for source mix, product mix, customer mix, cost structure.' 5

    # D06: funnel
    $slide = $deck.Slides.Add(6, $ppLayoutBlank)
    Add-Header $slide 'Funnel pages should locate loss before proposing action' 'D06 / FUNNEL'
    $stages = @(
        @{ label = 'Visitors'; value = '286K'; width = 620; color = $Black },
        @{ label = 'Open intent'; value = '183K'; width = 500; color = Rgb 80 80 80 },
        @{ label = 'Risk test'; value = '140K'; width = 415; color = Rgb 130 130 130 },
        @{ label = 'Order submit'; value = '103K'; width = 330; color = Rgb 180 180 180 },
        @{ label = 'Success'; value = '89K'; width = 260; color = $Red }
    )
    for ($i = 0; $i -lt $stages.Count; $i++) {
        $stage = $stages[$i]
        $y = 130 + ($i * 62)
        $x = 430 - ($stage.width / 2)
        Add-Box $slide $msoShapeRoundedRectangle $x $y $stage.width 42 $stage.color $stage.color 0 | Out-Null
        Add-Label $slide "$($stage.label)   $($stage.value)" ($x + 18) ($y + 11) ($stage.width - 36) 18 12 $White $true 2 | Out-Null
    }
    Add-Box $slide $msoShapeRoundedRectangle 742 198 150 150 $LightGray $Gray 0.8 | Out-Null
    Add-Label $slide 'Loss point' 765 224 100 22 16 $Black $true 1 | Out-Null
    Add-Box $slide $msoShapeRectangle 765 254 36 2.5 $Red $Red 0 | Out-Null
    Add-Label $slide 'Largest loss occurs between visitors and intent. Explain the cause before listing actions.' 765 286 96 64 11 $DarkGray $false 1 | Out-Null
    Add-Footer $slide 'Use for operation funnel, sales funnel, training completion, project conversion.' 6

    $pptxPath = Join-Path $OutDir 'data-chart-variants.pptx'
    $deck.SaveAs($pptxPath, $ppSaveAsOpenXMLPresentation)
    for ($i = 1; $i -le $deck.Slides.Count; $i++) {
        $pngPath = Join-Path $OutDir ("data-chart-variant-{0}.png" -f $i)
        $deck.Slides.Item($i).Export($pngPath, 'PNG', 1600, 900)
    }
}
finally {
    if ($null -ne $deck) { $deck.Close() }
    if ($null -ne $ppt) { $ppt.Quit() }
    if ($null -ne $ppt) { [System.Runtime.InteropServices.Marshal]::ReleaseComObject($ppt) | Out-Null }
}
