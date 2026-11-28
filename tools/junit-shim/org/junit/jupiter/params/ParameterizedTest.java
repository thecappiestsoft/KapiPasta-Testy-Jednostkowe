package org.junit.jupiter.params;
import java.lang.annotation.*;
@Retention(RetentionPolicy.RUNTIME) @Target({ElementType.METHOD, ElementType.TYPE})
public @interface ParameterizedTest { String name() default "[{index}] {arguments}"; }
