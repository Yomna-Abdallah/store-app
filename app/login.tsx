import React from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import RNPickerSelect from "react-native-picker-select";
import { useRouter } from "expo-router";

interface User {
  name: string;
  email: string;
  country: string;
  pass: string;
  confirmPass: string;
}

const formSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, "name must be at least 3 characters")
    .required("name is required"),
  email: Yup.string().email("invalid email").required("email is required"),
  country: Yup.string().required("country is required"),
  pass: Yup.string()
    .min(6, "must be at least 6 characters")
    .required("password is required"),
  confirmPass: Yup.string()
    .oneOf([Yup.ref("pass")], "passwords do not match")
    .required("confirm password"),
});

const RegisterForm = () => {
    
  const router = useRouter();
  const GoToNextPage = () => {
    router.push("/(tabs)/product");
  };

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<User>({
    resolver: yupResolver(formSchema),
  });

  function onSubmit(data: User) {
    console.log("Form data", data);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      {/* name */}
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="Enter your name"
            onBlur={onBlur}
            value={value}
            onChangeText={onChange}
            style={styles.input}
          />
        )}
      />
      {errors.name && <Text style={styles.error}>{errors.name.message}</Text>}

      {/* email */}
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="Enter your email"
            keyboardType="email-address"
            onBlur={onBlur}
            value={value}
            onChangeText={onChange}
            style={styles.input}
          />
        )}
      />
      {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}

      {/* dropdown List */}
      <Controller
        control={control}
        name="country"
        render={({ field: { onChange, value } }) => (
          <View style={styles.pickerWrapper}>
            <RNPickerSelect
              onValueChange={onChange}
              value={value}
              placeholder={{ label: "Choose country", value: "" }}
              items={[
                { label: "Egypt", value: "egypt" },
                { label: "USA", value: "usa" },
                { label: "Lebanon", value: "lebanon" },
              ]}
            />
          </View>
        )}
      />
      {errors.country && <Text style={styles.error}>{errors.country.message}</Text>}

      {/* password */}
      <Controller
        control={control}
        name="pass"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="Enter your password"
            secureTextEntry
            onBlur={onBlur}
            value={value}
            onChangeText={onChange}
            style={styles.input}
          />
        )}
      />
      {errors.pass && <Text style={styles.error}>{errors.pass.message}</Text>}

      {/* confirm Password */}
      <Controller
        control={control}
        name="confirmPass"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="Confirm password"
            secureTextEntry
            onBlur={onBlur}
            value={value}
            onChangeText={onChange}
            style={styles.input}
          />
        )}
      />
      {errors.confirmPass && (
        <Text style={styles.error}>{errors.confirmPass.message}</Text>
      )}

      {/* submit */}
      <View style={styles.btnContainer}>
        <Button
          title="Register"
          color="#1e86afff"
          onPress={handleSubmit((data) => {
            onSubmit(data);
            GoToNextPage();
          })}
        />
      </View>
    </View>
  );
};

export default RegisterForm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: "#F9FAFB",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 25,
    color: "#1e86afff",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    padding: 5,
    backgroundColor: "#fff",
    marginBottom: 8,
  },
  error: {
    color: "#DC2626",
    marginBottom: 8,
    fontSize: 14,
  },
  btnContainer: {
    marginTop: 20,
    borderRadius: 10,
    overflow: "hidden",
  },
});
