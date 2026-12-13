const todaySvg = d3.select("svg.today");

const barScale = d3.scaleLinear().domain([0, 2500]).range([1, 112]);

todaySvg
    .selectAll("rect")
    .data(todayData)
    .enter()
    .append("rect")
    .attr("x", (d, i) => {
        return i * 36;
    })
    .attr("y", (d, i) => {
        return 112;
    })
    .attr("width", 24)
    .attr("height", 0)
    .transition()
    .delay((d, i) => {
        return i * 20;
    })
    .attr("y", (d, i) => {
        return 112 - barScale(d);
    })
    .attr("height", (d, i) => {
        return barScale(d);
    });

todaySvg
    .selectAll("text")
    .data(todayData)
    .enter()
    .append("text")
    .attr("x", (d, i) => { return i * 36 + 12 })
    .attr("y", 130)
    .text((d, i) => {
        return i
    })
