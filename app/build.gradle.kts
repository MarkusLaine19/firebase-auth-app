plugins{
    id("com.google.gms.google-services") version "4.4.4" apply false
      id("com.android.application")

  // Add the Google services Gradle plugin

  id("com.google.gms.google-services")

  ...

}


dependencies {

  // Import the Firebase BoM

  implementation(platform("com.google.firebase:firebase-bom:34.6.0"))


  // TODO: Add the dependencies for Firebase products you want to use

  // When using the BoM, don't specify versions in Firebase dependencies

  implementation("com.google.firebase:firebase-analytics")
}