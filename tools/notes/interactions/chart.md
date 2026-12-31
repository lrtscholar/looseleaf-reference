# chart (home page bar chart)

- **At rest** the record bar's value is circled in blue pen with a handwritten "launch day!" beside it. The annotation is part of the chart.
- **Hover a bar**: a yellow highlighter band is laid behind the whole column, wider than the bar, and a small paper tooltip appears with a color chip, label and value. The bar itself does not change color.
- **Moving between bars**: the tooltip glides (left and top, 120 ms).
- **On load**: the data wipes in left to right (600 ms), then notes pop on afterward.

![Hover](chart-hover.jpg)

Other chart types, seen on the component page:

- **Bar, narrow**: the yellow band shows as a rim around the bar and behind its value.
- **Line**: a dashed pencil guide drops through the nearest point, the points on it get a second ring, and the paper tooltip lists every series.
- **Area**: washes are see-through marker over a solid pen edge. Same dashed guide.
- **Pie**: the hovered slice turns yellow and slides out of the pie.
- **Legend entry**: hover gives a highlighter swipe. Click **strikes the name through in pencil**, fades its chip, removes the series and rescales the axis.
- **Keyboard**: the whole chart takes one drawn blue focus loop and starts on the first bar with its tooltip open.

![Types](chart-types-hover.jpg)
![Legend](chart-legend.jpg)
