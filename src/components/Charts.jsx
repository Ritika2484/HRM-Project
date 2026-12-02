import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'
import { useReducedMotion } from 'motion/react'
import { EmptyState } from './ui.jsx'

const palette = ['#8055df', '#a587ee', '#c0aaf4', '#7045cf', '#9a6fe9', '#a998eb', '#6733c2', '#cabaf4']
const axis = { fill: '#706680', fontSize: 12 }
const tooltip = { border: '1px solid #ebe4f5', borderRadius: 12, boxShadow: '0 6px 24px #36215b17', fontSize: 13 }

export function TrendChart({ data, series, label }) {
  const reduced = useReducedMotion()
  return (
    <div className="chart trend-chart" aria-label={label} role="group">
      <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={1} initialDimension={{ width: 600, height: 220 }}>
        <AreaChart data={data} margin={{ top: 12, right: 12, bottom: 1, left: -12 }}>
          <defs>
            <linearGradient id="chart-primary-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="1%" stopColor={palette[0]} stopOpacity={0.19} /><stop offset="100%" stopColor={palette[0]} stopOpacity={0.015} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="#eeeaf4" strokeDasharray="4 4" />
          <XAxis dataKey="month" tick={axis} tickLine={false} axisLine={false} tickMargin={9} minTickGap={16} />
          <YAxis tick={axis} tickLine={false} axisLine={false} allowDecimals={false} tickMargin={9} />
          <Tooltip contentStyle={tooltip} cursor={{ stroke: '#baa6ec', strokeDasharray: '4 3' }} />
          {series.map(({ key, name }, index) => (
            <Area key={key} type="monotone" dataKey={key} name={name}
              stroke={index === 0 ? palette[0] : '#b6a1eb'} strokeWidth={2.7} strokeDasharray={index ? '5 5' : undefined}
              fill={index === 0 ? 'url(#chart-primary-fill)' : 'none'} activeDot={{ r: 5 }}
              dot={index === 0 && data.length < 8 ? { r: 3.3, fill: '#fff', strokeWidth: 2 } : false}
              isAnimationActive={!reduced} animationDuration={550} />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function ChartLegend({ series }) {
  return <div className="chart-legend">{series.map(({ key, name }, index) => <span key={key}><i className={index ? 'legend-secondary' : ''} />{name}</span>)}</div>
}

export function BarSummary({ data, label, unit }) {
  const reduced = useReducedMotion()
  if (!data.length) return <EmptyState title="No activity yet" detail="Results will appear when activity is recorded." />

  return (
    <div className="chart" style={{ height: Math.max(185, data.length * 31 + 20) }} aria-label={label} role="group">
      <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={1} initialDimension={{ width: 430, height: 230 }}>
        <BarChart data={data} layout="vertical" barSize={15} margin={{ top: 5, right: 19, left: 0, bottom: 1 }}>
          <CartesianGrid horizontal={false} stroke="#eeeaf4" strokeDasharray="4 4" />
          <XAxis type="number" allowDecimals={false} tick={axis} tickLine={false} axisLine={false} />
          <YAxis type="category" dataKey="name" width={114} tick={axis} tickLine={false} axisLine={false} interval={0} />
          <Tooltip contentStyle={tooltip} cursor={{ fill: '#f7f3fd' }} />
          <Bar name={unit} dataKey="value" radius={[0, 5, 5, 0]} isAnimationActive={!reduced} animationDuration={550}>
            {data.map(({ name }, index) => <Cell key={name} fill={palette[index % palette.length]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
