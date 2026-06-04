"""
Visualization Service for Stream Intelligence
Generates matplotlib charts and visualizations with algorithm information
"""

import io
import base64
from typing import Dict, List, Tuple
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
import seaborn as sns
import pandas as pd
import numpy as np

sns.set_style("whitegrid")
plt.rcParams['figure.figsize'] = (12, 6)
plt.rcParams['font.size'] = 10


class VisualizationService:
    """Service for generating matplotlib visualizations"""
    
    @staticmethod
    def create_platform_bar_chart(
        platforms: List[str],
        values: List[int],
        algorithm_name: str = "Platform Distribution - Bar Chart"
    ) -> str:
        """Create a bar chart for platform distribution"""
        fig, ax = plt.subplots(figsize=(12, 6))
        colors = sns.color_palette("husl", len(platforms))
        bars = ax.bar(platforms, values, color=colors, edgecolor='black', linewidth=1.2)
        
        # Add value labels on bars
        for bar in bars:
            height = bar.get_height()
            ax.text(bar.get_x() + bar.get_width()/2., height,
                   f'{int(height)}',
                   ha='center', va='bottom', fontweight='bold')
        
        ax.set_xlabel('Platform', fontsize=12, fontweight='bold')
        ax.set_ylabel('Number of Titles', fontsize=12, fontweight='bold')
        ax.set_title(f'{algorithm_name}\nContent Distribution Across Streaming Platforms', 
                    fontsize=14, fontweight='bold', pad=20)
        ax.grid(axis='y', alpha=0.3)
        
        # Add algorithm info
        ax.text(0.02, 0.98, 'Method: Categorical Count Aggregation',
               transform=ax.transAxes, fontsize=9, verticalalignment='top',
               bbox=dict(boxstyle='round', facecolor='wheat', alpha=0.5))
        
        plt.tight_layout()
        return VisualizationService._fig_to_base64(fig)
    
    @staticmethod
    def create_genre_horizontal_bar_chart(
        genres: List[str],
        values: List[int],
        algorithm_name: str = "Genre Distribution - Horizontal Bar Chart"
    ) -> str:
        """Create a horizontal bar chart for top genres"""
        fig, ax = plt.subplots(figsize=(10, 6))
        colors = sns.color_palette("coolwarm", len(genres))
        bars = ax.barh(genres, values, color=colors, edgecolor='black', linewidth=1.2)
        
        # Add value labels
        for i, bar in enumerate(bars):
            width = bar.get_width()
            ax.text(width, bar.get_y() + bar.get_height()/2.,
                   f' {int(width)}',
                   ha='left', va='center', fontweight='bold')
        
        ax.set_xlabel('Number of Titles', fontsize=12, fontweight='bold')
        ax.set_ylabel('Genre', fontsize=12, fontweight='bold')
        ax.set_title(f'{algorithm_name}\nMost Popular Genres on OTT Platforms',
                    fontsize=14, fontweight='bold', pad=20)
        ax.grid(axis='x', alpha=0.3)
        
        ax.text(0.98, 0.02, 'Method: Frequency Ranking by Occurrence',
               transform=ax.transAxes, fontsize=9, verticalalignment='bottom',
               horizontalalignment='right',
               bbox=dict(boxstyle='round', facecolor='lightblue', alpha=0.5))
        
        plt.tight_layout()
        return VisualizationService._fig_to_base64(fig)
    
    @staticmethod
    def create_content_type_pie_chart(
        content_types: List[str],
        values: List[int],
        algorithm_name: str = "Content Type Distribution - Pie Chart"
    ) -> str:
        """Create a pie chart for content type distribution"""
        fig, ax = plt.subplots(figsize=(10, 8))
        colors = sns.color_palette("Set2", len(content_types))
        
        wedges, texts, autotexts = ax.pie(
            values,
            labels=content_types,
            autopct='%1.1f%%',
            colors=colors,
            startangle=90,
            textprops={'fontsize': 11, 'fontweight': 'bold'},
            explode=[0.05] * len(content_types)
        )
        
        # Enhance autotext
        for autotext in autotexts:
            autotext.set_color('black')
            autotext.set_fontsize(10)
            autotext.set_fontweight('bold')
        
        ax.set_title(f'{algorithm_name}\nContent Type Breakdown Across All Platforms',
                    fontsize=14, fontweight='bold', pad=20)
        
        ax.text(0.5, -0.15, 'Method: Categorical Distribution Analysis',
               transform=ax.transAxes, fontsize=9, horizontalalignment='center',
               bbox=dict(boxstyle='round', facecolor='lightyellow', alpha=0.5))
        
        plt.tight_layout()
        return VisualizationService._fig_to_base64(fig)
    
    @staticmethod
    def create_rating_histogram(
        rating_ranges: List[str],
        values: List[int],
        algorithm_name: str = "Rating Distribution - Histogram"
    ) -> str:
        """Create a histogram for rating distribution"""
        fig, ax = plt.subplots(figsize=(12, 6))
        colors = ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd'][:len(rating_ranges)]
        bars = ax.bar(rating_ranges, values, color=colors, edgecolor='black', linewidth=1.5, alpha=0.8)
        
        # Add value labels
        for bar in bars:
            height = bar.get_height()
            ax.text(bar.get_x() + bar.get_width()/2., height,
                   f'{int(height)}',
                   ha='center', va='bottom', fontweight='bold', fontsize=10)
        
        ax.set_xlabel('Rating Range (Score)', fontsize=12, fontweight='bold')
        ax.set_ylabel('Number of Titles', fontsize=12, fontweight='bold')
        ax.set_title(f'{algorithm_name}\nContent Quality Distribution Analysis',
                    fontsize=14, fontweight='bold', pad=20)
        ax.grid(axis='y', alpha=0.3)
        
        # Add statistics
        mean_val = np.mean(values)
        ax.axhline(y=mean_val, color='red', linestyle='--', linewidth=2, label=f'Mean: {mean_val:.0f}')
        ax.legend()
        
        ax.text(0.02, 0.98, 'Method: Binned Distribution Analysis',
               transform=ax.transAxes, fontsize=9, verticalalignment='top',
               bbox=dict(boxstyle='round', facecolor='lightcyan', alpha=0.5))
        
        plt.tight_layout()
        return VisualizationService._fig_to_base64(fig)
    
    @staticmethod
    def create_trend_line_chart(
        years: List[str],
        values: List[int],
        algorithm_name: str = "Content Release Trend - Line Chart"
    ) -> str:
        """Create a line chart for content release trends"""
        fig, ax = plt.subplots(figsize=(14, 7))
        
        # Convert years to integers for plotting
        year_ints = [int(y) for y in years]
        
        ax.plot(year_ints, values, marker='o', linewidth=2.5, markersize=8,
               color='#2E86AB', markerfacecolor='#A23B72', markeredgewidth=2)
        ax.fill_between(year_ints, values, alpha=0.3, color='#2E86AB')
        
        # Add value labels on points
        for x, y in zip(year_ints, values):
            ax.text(x, y + 20, str(int(y)), ha='center', va='bottom',
                   fontweight='bold', fontsize=9)
        
        ax.set_xlabel('Release Year', fontsize=12, fontweight='bold')
        ax.set_ylabel('Number of Releases', fontsize=12, fontweight='bold')
        ax.set_title(f'{algorithm_name}\nContent Release Patterns Over Time (2015-Present)',
                    fontsize=14, fontweight='bold', pad=20)
        ax.grid(True, alpha=0.3, linestyle='--')
        ax.set_xticks(year_ints)
        ax.set_xticklabels(years, rotation=45)
        
        # Add trend information
        trend = "Increasing" if values[-1] > values[0] else "Decreasing"
        growth_rate = ((values[-1] - values[0]) / values[0] * 100) if values[0] > 0 else 0
        
        info_text = f'Trend: {trend}\nGrowth: {growth_rate:+.1f}%'
        ax.text(0.98, 0.97, info_text,
               transform=ax.transAxes, fontsize=10, verticalalignment='top',
               horizontalalignment='right', fontweight='bold',
               bbox=dict(boxstyle='round', facecolor='lightgreen', alpha=0.6))
        
        ax.text(0.02, 0.98, 'Method: Time-Series Trend Analysis',
               transform=ax.transAxes, fontsize=9, verticalalignment='top',
               bbox=dict(boxstyle='round', facecolor='lightyellow', alpha=0.5))
        
        plt.tight_layout()
        return VisualizationService._fig_to_base64(fig)
    
    @staticmethod
    def create_algorithm_comparison_chart() -> str:
        """Create a comparison chart of different algorithms"""
        fig, ax = plt.subplots(figsize=(12, 7))
        
        algorithms = ['TF-IDF', 'NMF', 'Hybrid', 'Popularity']
        metrics = {
            'Speed': [9, 6, 6, 10],
            'Accuracy': [7, 7, 9, 4],
            'Interpretability': [9, 6, 6, 9],
            'Cold-Start': [10, 3, 8, 10],
            'Diversity': [6, 8, 8, 3]
        }
        
        x = np.arange(len(algorithms))
        width = 0.15
        
        colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A']
        
        for i, (metric, values) in enumerate(metrics.items()):
            offset = (i - 2) * width
            bars = ax.bar(x + offset, values, width, label=metric, alpha=0.8, edgecolor='black')
            
            # Add value labels
            for bar in bars:
                height = bar.get_height()
                ax.text(bar.get_x() + bar.get_width()/2., height,
                       f'{int(height)}',
                       ha='center', va='bottom', fontsize=8)
        
        ax.set_ylabel('Score (out of 10)', fontsize=12, fontweight='bold')
        ax.set_title('ML Algorithm Performance Comparison\nStream Intelligence Recommendation Engines',
                    fontsize=14, fontweight='bold', pad=20)
        ax.set_xticks(x)
        ax.set_xticklabels(algorithms, fontsize=11, fontweight='bold')
        ax.legend(loc='upper left', fontsize=10, framealpha=0.9)
        ax.set_ylim(0, 11)
        ax.grid(axis='y', alpha=0.3)
        
        ax.text(0.98, 0.02, 'Metrics: Speed, Accuracy, Interpretability, Cold-Start Performance, Diversity',
               transform=ax.transAxes, fontsize=9, verticalalignment='bottom',
               horizontalalignment='right', style='italic',
               bbox=dict(boxstyle='round', facecolor='white', alpha=0.7))
        
        plt.tight_layout()
        return VisualizationService._fig_to_base64(fig)
    
    @staticmethod
    def _fig_to_base64(fig) -> str:
        """Convert matplotlib figure to base64 encoded image"""
        buffer = io.BytesIO()
        fig.savefig(buffer, format='png', dpi=100, bbox_inches='tight')
        buffer.seek(0)
        image_base64 = base64.b64encode(buffer.read()).decode()
        plt.close(fig)
        return image_base64
    
    @staticmethod
    def create_all_charts_dict(chart_data: Dict) -> Dict[str, str]:
        """Create all charts and return as dictionary"""
        return {
            'platform_distribution': VisualizationService.create_platform_bar_chart(
                chart_data['platforms']['labels'],
                chart_data['platforms']['values'],
                chart_data['platforms']['algorithm']
            ),
            'genre_distribution': VisualizationService.create_genre_horizontal_bar_chart(
                chart_data['genres']['labels'],
                chart_data['genres']['values'],
                chart_data['genres']['algorithm']
            ),
            'content_type_distribution': VisualizationService.create_content_type_pie_chart(
                chart_data['content_types']['labels'],
                chart_data['content_types']['values'],
                chart_data['content_types']['algorithm']
            ),
            'rating_distribution': VisualizationService.create_rating_histogram(
                chart_data['rating_distribution']['labels'],
                chart_data['rating_distribution']['values'],
                chart_data['rating_distribution']['algorithm']
            ),
            'release_trend': VisualizationService.create_trend_line_chart(
                chart_data['year_trend']['labels'],
                chart_data['year_trend']['values'],
                chart_data['year_trend']['algorithm']
            ),
            'algorithm_comparison': VisualizationService.create_algorithm_comparison_chart()
        }
