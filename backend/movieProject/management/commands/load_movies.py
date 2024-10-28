import os
from pyspark.sql import SparkSession
from django.core.management.base import BaseCommand
from datetime import datetime
from movieProject.models import Movie

class Command(BaseCommand):
    #help = 'Load movies from CSV file using PySpark'
    def handle(self, *args, **kwargs):
        # Initialize SparkSession
        spark_builder = SparkSession.builder.appName("fetch_movies").config("spark.executor.extraJavaOptions", "-Xss4m").config(
            "spark.driver.extraJavaOptions", "-Xss4m").getOrCreate()
        movies_df = spark_builder.read.csv("movieProject/dataset/tmdb_all_movies_with_images.csv", header=True,
                                           inferSchema=True)

        # Function to parse date
        def parse_date(date_str):
            try:
                return datetime.strptime(date_str, '%Y-%m-%d')
            except:
                return None

        def safe_float(value):
            try:
                return float(value)
            except (ValueError, TypeError):
                return None

        def safe_integer(value):
            try:
                return int(value)
            except (ValueError, TypeError):
                return None

        # Iterate over DataFrame rows and save to Django model
        for row in movies_df.collect():
            Movie.objects.create(
                title=row['title'] if row['title'] else 'Unknown Title',
                release_date=parse_date(row['release_date']) if row['release_date'] else None,
                genres=row['genres'] if row['genres'] else 'Unknown',
                popularity=safe_float(row['popularity']),
                vote_average=safe_float(row["vote_average"]),
                vote_count=safe_integer(row['vote_count']),
                overview=row['overview'] if row['overview'] else 'No overview available',
                poster_path=row['poster_path'] if row['poster_path'] else '',
            )

        spark_builder.stop()
        self.stdout.write(self.style.SUCCESS('Successfully loaded movies from CSV'))

