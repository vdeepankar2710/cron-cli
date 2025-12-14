#!/usr/bin/env node

console.log("Hello from my CLI tool!");

const args = process.argv.slice(2);

if (args.length === 0) {
  console.log("Usage: mycli <name>");
} else {
    function parseField(field, min, max) {
        if (field === '*') {
            const res = [];
            for (let i = min; i <= max; i++) {
                res.push(i);
            }
            return res;
        }
        
        const results = new Set();
        const segments = field.split(',');
        
        for (const segment of segments) {
            if (segment.includes('-')) {    //if the case range is like 3-18
                const [start, end] = segment.split('-').map(Number);
                for (let i = start; i <= end; i++) {
                    results.add(i);
                }
            } else if (segment.includes('/')) {  // case where steps are like */15
                const [range, step] = segment.split('/');
                const stepVal = Number(step);
                const rangeStart = range === '*' ? min : Number(range);
                const rangeEnd = max;
                
                for (let i = rangeStart; i <= rangeEnd; i += stepVal) {
                    results.add(i);
                }
            } else {
                // Single value
                results.add(Number(segment));
            }
        }
        
        // Sort and return as array
        return Array.from(results).sort();
    }
    

    function parseCronExpression(cronStr) {
        const parts = cronStr.split(/\s+/);
        
        // Ensures having at least 5 fields + command
        if (parts.length < 6) {
            throw new Error('Invalid cron expression');
        }
        
        const [minute, hour, dayOfMonth, month, dayOfWeek, command] = parts;
        
        return {
            minute: parseField(minute, 0, 59),
            hour: parseField(hour, 0, 23),
            dayOfMonth: parseField(dayOfMonth, 1, 31),
            month: parseField(month, 1, 12),
            dayOfWeek: parseField(dayOfWeek, 1, 7),
            command: command
        };
    }

    
    // assuming Arg 0 is the cron string to be prased. 
    const cronStr = args[0];

    const parsed = parseCronExpression(cronStr);

    console.log(`minute ${parsed.minute.join(' ')}`);
    console.log(`hour ${parsed.hour.join(' ')}`);
    console.log(`day of month ${parsed.dayOfMonth.join(' ')}`);
    console.log(`month ${parsed.month.join(' ')}`);
    console.log(`day of week ${parsed.dayOfWeek.join(' ')}`);
    console.log(`command ${parsed.command}`);

}