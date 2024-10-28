# Build a recommendation system model
## Import Libraries
from pyspark.sql import SparkSession
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from pyspark.sql.functions import monotonically_increasing_id
from pyspark.sql.functions import *
from pyspark.ml.recommendation import ALS
from pyspark.ml.tuning import ParamGridBuilder, CrossValidator

## create and configure spark
recommendation_spark = SparkSession.builder.appName('RecommendationSystem').config("spark.driver.memory", "4g").config("spark.executor.memory", "8g").config("spark.executor.extraJavaOptions", "-Xss4m").config("spark.driver.extraJavaOptions", "-Xss4m").getOrCreate()

## Read Data
recommendation_df = recommendation_spark.read.csv('tmdb_all_movies_with_images.csv', header=True, inferSchema=True)

recommendation_df.count()

## Data Processing

print(recommendation_df.show())
print(recommendation_df.printSchema())

## Extracting distinct user IDs
title = recommendation_df.select("id").distinct()
print(title.show())

title = title.coalesce(1)
print(title.show())
title = title.withColumn("titleId", monotonically_increasing_id()).persist()
print(title.show())


## Movie integer IDs
movies = recommendation_df.select("overview").distinct()
movies = movies.coalesce(1)
movies = movies.withColumn(
    "movieId", monotonically_increasing_id()).persist()
print(movies.show())

## Joining UserIds and MovieIds
recommendation_df_ids = recommendation_df.join(
    title, "id", "left").join(movies, "overview", "left")

print(recommendation_df_ids.show())

recommendation_data = recommendation_df_ids.select(
                                            col("titleId").alias("title_id"),
                                            col("movieId").alias("movie_id"),
                                            col("vote_average").alias("rating")
)

recommendation_data.show()
recommendation_data.printSchema()

recommendation_data.groupBy("title_id", "rating").count().select(min("rating")).show()
recommendation_data.groupBy("movie_id").count().select(min("count")).show()

recommendation_data = recommendation_data.select(col("title_id").cast("integer"), col("movie_id").cast("integer"), col("rating").cast("double"))
recommendation_data.printSchema()

als_model = ALS(userCol='title_id', itemCol='movie_id', ratingCol='rating',
                rank=25, maxIter=25, regParam=.05, alpha=40,
                nonnegative=True,
                coldStartStrategy="drop",
                implicitPrefs=False)

recommendation_data = recommendation_data.withColumn('rating', col('rating').cast("int"))
recommendation_data = recommendation_data.dropna()

numerator = recommendation_data.select("rating").count()

num_titles = recommendation_data.select("title_id").distinct().count()
num_movies = recommendation_data.select("movie_id").distinct().count()

denominator = num_titles * num_movies

sparsity = (1.0 - (numerator * 1.0)/denominator)*100
print("The ratings dataframe is ", "%.2f" % sparsity + "% empty.")

recommendation_data.filter(col("title_id") < 100).show()
recommendation_data.groupBy("title_id").count().show()


(training_data, test_data) = recommendation_data.randomSplit([0.8, 0.2], seed=42)

param_grid = ParamGridBuilder().addGrid(als_model.rank, [5, 40, 80, 120]).addGrid(als_model.maxIter, [5, 100, 250, 500]).addGrid(als_model.regParam, [.05, .1, 1.5]).build()


# Import RegressionEvaluator
from pyspark.ml.evaluation import RegressionEvaluator

# Complete the evaluator code
evaluator = RegressionEvaluator(metricName="rmse", labelCol="rating", predictionCol="prediction")

cv = CrossValidator(estimator=als_model,
                    estimatorParamMaps=param_grid,
                    evaluator=evaluator,
                    numFolds=5)

model = cv.fit(training_data)

best_model = model.bestModel

predictions = best_model.transform(test_data)

# Extract the 3 parameters
print(evaluator.getMetricName())
print(evaluator.getLabelCol())
print(evaluator.getPredictionCol())

RMSE = evaluator.evaluate(predictions)

print(RMSE)
print(predictions.show())