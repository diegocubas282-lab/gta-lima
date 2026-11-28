export interface FolderNode {
  path: string;
  module: string;
  classes: Array<{ name: string; base: string; role: string }>;
}

export interface CppFileEntry {
  id: string;
  filename: string;
  module: string;
  summary: string;
  code: string;
}

export const UE5_FOLDER_TREE: FolderNode[] = [
  {
    path: 'Source/NuevaLima/Core/',
    module: 'Core',
    classes: [
      { name: 'ANuevaLimaGameMode', base: 'AGameModeBase', role: 'Ciclo de partida, respawn por distrito y reglas de mundo abierto Lima 2026.' },
      { name: 'UNuevaLimaGameInstance', base: 'UGameInstance', role: 'Persistencia de economía dual (Efectivo Soles / Banca Digital-Yape), propiedades y reputación.' },
      { name: 'ULimaRealpolitikEconomySubsystem', base: 'UGameInstanceSubsystem', role: 'Balance de cupos/extorsión, logística portuaria Callao, lavanderías formales y facciones.' },
      { name: 'ULimaSupplySystemComponent', base: 'UActorComponent', role: 'Sistema de Suministros independiente: compra de botiquín, chaleco, munición y paquete táctico.' },
      { name: 'ULimaWeatherSubsystem', base: 'UTickableWorldSubsystem', role: 'Clima costero realista: Panza de Burro, Garúa Nocturna (asfalto húmedo) y Verano Pacífico.' },
      { name: 'ILimaInteractable', base: 'UInterface', role: 'Contrato común para vehículos, agentes/cajeros, estaciones Metro y galerías.' },
    ],
  },
  {
    path: 'Source/NuevaLima/Player/',
    module: 'Player',
    classes: [
      { name: 'ANuevaLimaCharacter', base: 'ACharacter', role: 'Locomoción TPS, escalada en cerros/muros, cobertura dinámica, nado y combate.' },
      { name: 'ALimaPlayerController', base: 'APlayerController', role: 'Enhanced Input Mapping Contexts (A pie / Conducción / Cobertura / Menú).' },
      { name: 'ULimaCoverComponent', base: 'UActorComponent', role: 'Detección por LineTrace, anclaje a muros/autos, corner-peek y mitigación de daño.' },
      { name: 'ULimaArsenalComponent', base: 'UActorComponent', role: 'Rueda de armas, retroceso procedural, recarga y proyectiles/hitscan.' },
      { name: 'ULimaPhysicalAnimationComponent', base: 'UPhysicalAnimationComponent', role: 'IK de pies/manos en pendientes, física de impacto (stagger) y recuperación al locomoción.' },
    ],
  },
  {
    path: 'Source/NuevaLima/Vehicles/',
    module: 'Vehicles',
    classes: [
      { name: 'ALimaVehicleBase', base: 'AWheeledVehiclePawn', role: 'Físicas Chaos Wheeled, deformación progresiva y suspensión para rompe-muelles.' },
      { name: 'ALimaMetropolitanoBusPawn', base: 'ALimaVehicleBase', role: 'Bus articulado BRT con fuelle central y prioridad en carril segregado de Vía Expresa.' },
      { name: 'ALimaDeliveryMotoPawn', base: 'ALimaVehicleBase', role: 'Moto lineal de reparto con caja térmica y filtrado ágil entre filas en hora punta.' },
      { name: 'ALimaCombiPawn', base: 'ALimaVehicleBase', role: 'Cúster/Combi urbana con paradas dinámicas y peso elevado.' },
      { name: 'ALimaMototaxiPawn', base: 'ALimaVehicleBase', role: 'Vehículo ligero de 3 ruedas optimizado para callejones de S.M.P. y laderas.' },
    ],
  },
  {
    path: 'Source/NuevaLima/AI_Traffic/',
    module: 'AI_Traffic',
    classes: [
      { name: 'ALimaTrafficManager', base: 'AActor', role: 'MassEntity + AIPerception: correteo de combis, cambios de carril sin aviso y claxon para buses, mototaxis y autos.' },
      { name: 'ULimaMixedTrafficSubsystem', base: 'UWorldSubsystem', role: 'MassEntity + Splines: hora punta, carril BRT, desvío por obras y filtrado de motos delivery.' },
      { name: 'ALimaTrafficAIController', base: 'AAIController', role: 'IA diferenciada: rigor BRT, zigzagueo de delivery, correteo informal y frenado en baches.' },
      { name: 'ALimaContextualNpcAIController', base: 'AAIController', role: 'IA contextual no hostil (Ciudadano, Comerciante, Banda): Peaceful → Curious → Fleeing/Defensive → Hostile.' },
      { name: 'ULimaCrowdSubsystem', base: 'UWorldSubsystem', role: 'Multitudes 2026: oficinistas San Isidro, estibadores Callao, vendedores Gamarra y repartidores.' },
    ],
  },
  {
    path: 'Source/NuevaLima/WantedSystem/',
    module: 'WantedSystem',
    classes: [
      { name: 'UWantedSystemSubsystem', base: 'UTickableWorldSubsystem', role: '5 niveles de búsqueda (Serenazgo distrital, PNP Águilas Negras, SUAT) y cooldown por LoS.' },
      { name: 'ALimaPoliceSpawner', base: 'AActor', role: 'Despliegue de bloqueos en puentes del Rímac, motos PNP y unidades tácticas.' },
      { name: 'ALimaHideZoneVolume', base: 'ATriggerBox', role: 'Volúmenes en callejones de cerros, galerías y sótanos subterráneos para romper LoS.' },
    ],
  },
  {
    path: 'Source/NuevaLima/World_Districts/',
    module: 'World_Districts',
    classes: [
      { name: 'ANuevaLimaWorldGenerator', base: 'AActor', role: 'Generador 3D de Lima (Landscape/Procedural, PCG, HISM, cerros, playas, 14 distritos y sectores dinámicos).' },
      { name: 'ALimaRoadGenerator', base: 'AActor', role: 'Red vial completa (Autopistas, Avenidas, Calles, Callejones, Puentes, Túneles, Caminos de Cerros e Intersecciones).' },
      { name: 'ULima2026DistrictDataAsset', base: 'UPrimaryDataAsset', role: 'Configuración 2026: macro-zona, Data Layers de Metro/Obras, facción dominante y curvas de tráfico.' },
      { name: 'ULimaWorldPartitionHelper', base: 'UBlueprintFunctionLibrary', role: 'Activación de Data Layers (DL_Metro_L1_Viaducto, DL_Metro_L2_Subterraneo, DL_Callao_JorgeChavez).' },
      { name: 'ALimaSeamlessInteriorVolume', base: 'AActor', role: 'Streaming por Data Layers + Audio Occlusion + Auto-Exposure sin pantallas de carga.' },
      { name: 'ALimaInteractiveDoor', base: 'AActor', role: 'Puerta física con bisagra reactiva al empuje/patada y oclusión acústica dinámica.' },
      { name: 'ALimaOpeningCinematicDirector', base: 'AActor', role: 'Level Sequence de apertura (Costa Verde → Vía Expresa → Miraflores) con transición continua.' },
    ],
  },
  {
    path: 'Source/NuevaLima/UI/',
    module: 'UI',
    classes: [
      { name: 'ALimaWorldMap', base: 'AActor', role: 'Gestor del mapa completo GTA de Nueva Lima: 14 distritos, marcadores, waypoints GPS y captura ortográfica.' },
      { name: 'ULimaMinimapWidget', base: 'UUserWidget', role: 'Minimapa y mapa expandido en pantalla sincronizado con ANuevaLimaCharacter y ELimaLocomotionState.' },
      { name: 'ULimaMapMarkerComponent', base: 'UActorComponent', role: 'Marcador registrable para Misiones, Hospitales, Garajes, Tiendas y Puntos de Interés.' },
      { name: 'ULimaHUDWidget', base: 'UCommonActivatableWidget', role: 'HUD minimalista en esquinas: Radar rotatorio, conos PNP, GPS, vitals, ammo y botón Suministros [U].' },
      { name: 'ULimaWeaponWheelWidget', base: 'UUserWidget', role: 'Rueda radial de 8 categorías con TimeDilation 0.25x, filtro paso bajo y acceso a Suministros.' },
      { name: 'ULimaSupplyMenuWidget', base: 'UUserWidget', role: 'Modal dedicado de Suministros (ZOrder=40) con gestión de foco, atajos 1–4/Esc y validación de fondos.' },
      { name: 'ULimaWorldMapWidget', base: 'UCommonActivatableWidget', role: 'Menú de pausa con Mapa GPS interactivo (WorldToMap/MapToWorld), zoom, filtros, Radio FM y reloj 24h.' },
    ],
  },
];

export const CPP_SOURCE_FILES: CppFileEntry[] = [
  {
    id: 'char_h',
    filename: 'Player/NuevaLimaCharacter.h',
    module: 'Player',
    summary: 'Declaración de ANuevaLimaCharacter: locomoción TPS, escalada en cerros, cobertura dinámica y entrada a vehículos.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20)
#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "InputActionValue.h"
#include "NuevaLimaCharacter.generated.h"

class USpringArmComponent;
class UCameraComponent;
class UInputMappingContext;
class UInputAction;
class ALimaVehicleBase;

UENUM(BlueprintType)
enum class ELimaLocomotionState : uint8
{
    FreeMove    UMETA(DisplayName = "Movimiento Libre"),
    InCover     UMETA(DisplayName = "En Cobertura"),
    Climbing    UMETA(DisplayName = "Escalando Cerro/Muro"),
    Driving     UMETA(DisplayName = "Conduciendo")
};

UCLASS()
class NUEVALIMA_API ANuevaLimaCharacter : public ACharacter
{
    GENERATED_BODY()

public:
    ANuevaLimaCharacter();

    virtual void Tick(float DeltaTime) override;
    virtual void SetupPlayerInputComponent(UInputComponent* PlayerInputComponent) override;
    virtual float TakeDamage(float DamageAmount, struct FDamageEvent const& DamageEvent,
        AController* EventInstigator, AActor* DamageCauser) override;

    UFUNCTION(BlueprintPure, Category = "Lima|Estado")
    ELimaLocomotionState GetLocomotionState() const { return CurrentState; }

protected:
    virtual void BeginPlay() override;

    // --- Componentes de Cámara ---
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Camera")
    TObjectPtr<USpringArmComponent> CameraBoom;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Camera")
    TObjectPtr<UCameraComponent> FollowCamera;

    // --- Enhanced Input ---
    UPROPERTY(EditDefaultsOnly, Category = "Input")
    TObjectPtr<UInputMappingContext> OnFootMappingContext;

    UPROPERTY(EditDefaultsOnly, Category = "Input")
    TObjectPtr<UInputAction> MoveAction;

    UPROPERTY(EditDefaultsOnly, Category = "Input")
    TObjectPtr<UInputAction> LookAction;

    UPROPERTY(EditDefaultsOnly, Category = "Input")
    TObjectPtr<UInputAction> JumpClimbAction;

    UPROPERTY(EditDefaultsOnly, Category = "Input")
    TObjectPtr<UInputAction> CoverAction;

    UPROPERTY(EditDefaultsOnly, Category = "Input")
    TObjectPtr<UInputAction> InteractVehicleAction;

    UPROPERTY(EditDefaultsOnly, Category = "Input")
    TObjectPtr<UInputAction> AimAction;

    // --- Parámetros de Escalada en Cerros y Cobertura ---
    UPROPERTY(EditDefaultsOnly, Category = "Lima|CerroClimb")
    float MaxClimbHeight = 230.0f; // Altura máxima de muros de ladrillo o escaleras altas

    UPROPERTY(EditDefaultsOnly, Category = "Lima|CerroClimb")
    float ClimbForwardCheckDist = 95.0f;

    UPROPERTY(EditDefaultsOnly, Category = "Lima|Cover")
    float CoverTraceDistance = 140.0f;

    UPROPERTY(EditDefaultsOnly, Category = "Lima|Cover")
    float CoverDamageMultiplier = 0.25f; // Mitiga 75% del daño frontal en cobertura

private:
    ELimaLocomotionState CurrentState = ELimaLocomotionState::FreeMove;

    FVector CoverSurfaceNormal = FVector::ZeroVector;
    bool bIsPeekingToAim = false;

    bool bIsMantling = false;
    float MantleAlpha = 0.0f;
    FVector MantleStartLoc = FVector::ZeroVector;
    FVector MantleTargetLoc = FVector::ZeroVector;

    UPROPERTY()
    TObjectPtr<ALimaVehicleBase> CurrentVehicle = nullptr;

    // Handlers de Input
    void HandleMove(const FInputActionValue& Value);
    void HandleLook(const FInputActionValue& Value);
    void HandleJumpOrClimb();
    void HandleToggleCover();
    void HandleInteractVehicle();
    void HandleAimStarted();
    void HandleAimCompleted();

    // Sistemas internos
    bool TryPerformCerroClimb();
    void UpdateMantleInterpolation(float DeltaTime);
    void UpdateCoverSlideMovement(float RightInput, float DeltaTime);
};`,
  },
  {
    id: 'char_cpp',
    filename: 'Player/NuevaLimaCharacter.cpp',
    module: 'Player',
    summary: 'Implementación completa del controlador del jugador: movimiento relativo a cámara, escalada/mantle en cerros, cobertura dinámica con LineTrace y robo/entrada a vehículos.',
    code: `#include "Player/NuevaLimaCharacter.h"
#include "Camera/CameraComponent.h"
#include "GameFramework/SpringArmComponent.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "EnhancedInputComponent.h"
#include "EnhancedInputSubsystems.h"
#include "Kismet/KismetSystemLibrary.h"
#include "Vehicles/LimaVehicleBase.h"
#include "WantedSystem/WantedSystemSubsystem.h"

ANuevaLimaCharacter::ANuevaLimaCharacter()
{
    PrimaryActorTick.bCanEverTick = true;

    bUseControllerRotationPitch = false;
    bUseControllerRotationYaw = false;
    bUseControllerRotationRoll = false;

    UCharacterMovementComponent* MoveComp = GetCharacterMovement();
    MoveComp->bOrientRotationToMovement = true;
    MoveComp->RotationRate = FRotator(0.0f, 540.0f, 0.0f);
    MoveComp->MaxWalkSpeed = 460.0f;
    MoveComp->MaxWalkSpeedCrouched = 250.0f;
    MoveComp->GetNavAgentPropertiesRef().bCanCrouch = true;
    // Permite subir pendientes empinadas y escaleras irregulares de los cerros limeños
    MoveComp->SetWalkableFloorAngle(52.0f);
    MoveComp->MaxStepHeight = 48.0f;

    CameraBoom = CreateDefaultSubobject<USpringArmComponent>(TEXT("CameraBoom"));
    CameraBoom->SetupAttachment(RootComponent);
    CameraBoom->TargetArmLength = 340.0f;
    CameraBoom->SocketOffset = FVector(0.0f, 55.0f, 65.0f); // Encuadre TPS estilo AAA
    CameraBoom->bUsePawnControlRotation = true;

    FollowCamera = CreateDefaultSubobject<UCameraComponent>(TEXT("FollowCamera"));
    FollowCamera->SetupAttachment(CameraBoom, USpringArmComponent::SocketName);
    FollowCamera->bUsePawnControlRotation = false;
}

void ANuevaLimaCharacter::BeginPlay()
{
    Super::BeginPlay();

    if (const APlayerController* PC = Cast<APlayerController>(Controller))
    {
        if (UEnhancedInputLocalPlayerSubsystem* Subsystem =
            ULocalPlayer::GetSubsystem<UEnhancedInputLocalPlayerSubsystem>(PC->GetLocalPlayer()))
        {
            if (OnFootMappingContext)
            {
                Subsystem->AddMappingContext(OnFootMappingContext, 0);
            }
        }
    }
}

void ANuevaLimaCharacter::SetupPlayerInputComponent(UInputComponent* PlayerInputComponent)
{
    Super::SetupPlayerInputComponent(PlayerInputComponent);

    if (UEnhancedInputComponent* Input = CastChecked<UEnhancedInputComponent>(PlayerInputComponent))
    {
        Input->BindAction(MoveAction, ETriggerEvent::Triggered, this, &ANuevaLimaCharacter::HandleMove);
        Input->BindAction(LookAction, ETriggerEvent::Triggered, this, &ANuevaLimaCharacter::HandleLook);
        Input->BindAction(JumpClimbAction, ETriggerEvent::Started, this, &ANuevaLimaCharacter::HandleJumpOrClimb);
        Input->BindAction(CoverAction, ETriggerEvent::Started, this, &ANuevaLimaCharacter::HandleToggleCover);
        Input->BindAction(InteractVehicleAction, ETriggerEvent::Started, this, &ANuevaLimaCharacter::HandleInteractVehicle);
        Input->BindAction(AimAction, ETriggerEvent::Started, this, &ANuevaLimaCharacter::HandleAimStarted);
        Input->BindAction(AimAction, ETriggerEvent::Completed, this, &ANuevaLimaCharacter::HandleAimCompleted);
    }
}

void ANuevaLimaCharacter::Tick(float DeltaTime)
{
    Super::Tick(DeltaTime);

    if (bIsMantling)
    {
        UpdateMantleInterpolation(DeltaTime);
    }

    // Suavizado de FOV al apuntar o tomar cobertura
    const float TargetFOV = bIsPeekingToAim ? 72.0f : 90.0f;
    FollowCamera->SetFieldOfView(FMath::FInterpTo(FollowCamera->FieldOfView, TargetFOV, DeltaTime, 10.0f));
}

void ANuevaLimaCharacter::HandleMove(const FInputActionValue& Value)
{
    if (CurrentState == ELimaLocomotionState::Driving || bIsMantling) return;

    const FVector2D MovementVector = Value.Get<FVector2D>();
    if (!Controller) return;

    if (CurrentState == ELimaLocomotionState::InCover)
    {
        UpdateCoverSlideMovement(MovementVector.X, GetWorld()->GetDeltaSeconds());
        // Si el jugador empuja hacia atrás alejándose del muro, sale automáticamente de cobertura
        if (MovementVector.Y < -0.65f)
        {
            HandleToggleCover();
        }
        return;
    }

    const FRotator YawRotation(0.0f, Controller->GetControlRotation().Yaw, 0.0f);
    const FVector ForwardDir = FRotationMatrix(YawRotation).GetUnitAxis(EAxis::X);
    const FVector RightDir = FRotationMatrix(YawRotation).GetUnitAxis(EAxis::Y);

    AddMovementInput(ForwardDir, MovementVector.Y);
    AddMovementInput(RightDir, MovementVector.X);
}

void ANuevaLimaCharacter::HandleLook(const FInputActionValue& Value)
{
    const FVector2D LookAxis = Value.Get<FVector2D>();
    AddControllerYawInput(LookAxis.X);
    AddControllerPitchInput(LookAxis.Y);
}

void ANuevaLimaCharacter::HandleJumpOrClimb()
{
    if (CurrentState == ELimaLocomotionState::Driving || bIsMantling) return;

    if (CurrentState == ELimaLocomotionState::InCover)
    {
        // Saltar desde cobertura intenta trepar el obstáculo frontal directamente
        HandleToggleCover();
    }

    if (!TryPerformCerroClimb())
    {
        Jump();
    }
}

bool ANuevaLimaCharacter::TryPerformCerroClimb()
{
    const FVector Start = GetActorLocation() + FVector(0.0f, 20.0f, 0.0f);
    const FVector End = Start + GetActorForwardVector() * ClimbForwardCheckDist;

    FHitResult WallHit;
    FCollisionQueryParams Params;
    Params.AddIgnoredActor(this);

    // 1. Trazado horizontal para detectar muro de ladrillo, reja o escalón alto en el cerro
    if (!GetWorld()->SweepSingleByChannel(WallHit, Start, End, FQuat::Identity,
        ECC_Visibility, FCollisionShape::MakeSphere(22.0f), Params))
    {
        return false;
    }

    // 2. Trazado vertical descendente sobre el obstáculo para validar superficie habitable
    const FVector DownStart = WallHit.ImpactPoint + GetActorForwardVector() * 45.0f + FVector(0.0f, 0.0f, MaxClimbHeight);
    const FVector DownEnd = DownStart - FVector(0.0f, 0.0f, MaxClimbHeight + 30.0f);

    FHitResult LedgeHit;
    if (!GetWorld()->LineTraceSingleByChannel(LedgeHit, DownStart, DownEnd, ECC_Visibility, Params))
    {
        return false;
    }

    const float HeightDiff = LedgeHit.ImpactPoint.Z - GetActorLocation().Z;
    if (HeightDiff < 45.0f || HeightDiff > MaxClimbHeight)
    {
        return false;
    }

    // Iniciar transición suave de escalada (Mantle)
    bIsMantling = true;
    MantleAlpha = 0.0f;
    MantleStartLoc = GetActorLocation();
    MantleTargetLoc = LedgeHit.ImpactPoint + FVector(0.0f, 0.0f, 92.0f);
    CurrentState = ELimaLocomotionState::Climbing;
    GetCharacterMovement()->SetMovementMode(MOVE_Flying);
    return true;
}

void ANuevaLimaCharacter::UpdateMantleInterpolation(float DeltaTime)
{
    MantleAlpha = FMath::Min(1.0f, MantleAlpha + DeltaTime * 3.2f);
    const FVector NewLoc = FMath::Lerp(MantleStartLoc, MantleTargetLoc, FMath::SmoothStep(0.0f, 1.0f, MantleAlpha));
    SetActorLocation(NewLoc, false);

    if (MantleAlpha >= 1.0f)
    {
        bIsMantling = false;
        CurrentState = ELimaLocomotionState::FreeMove;
        GetCharacterMovement()->SetMovementMode(MOVE_Walking);
    }
}

void ANuevaLimaCharacter::HandleToggleCover()
{
    if (CurrentState == ELimaLocomotionState::Driving || bIsMantling) return;

    if (CurrentState == ELimaLocomotionState::InCover)
    {
        CurrentState = ELimaLocomotionState::FreeMove;
        UnCrouch();
        GetCharacterMovement()->bOrientRotationToMovement = true;
        return;
    }

    // Buscar muro de ladrillo, puesto de mercado o carrocería de auto frente al jugador
    const FVector Start = GetActorLocation();
    const FVector End = Start + GetActorForwardVector() * CoverTraceDistance;
    FHitResult Hit;
    FCollisionQueryParams Params;
    Params.AddIgnoredActor(this);

    if (GetWorld()->LineTraceSingleByChannel(Hit, Start, End, ECC_Visibility, Params))
    {
        CoverSurfaceNormal = Hit.ImpactNormal;
        CurrentState = ELimaLocomotionState::InCover;
        Crouch();

        // Pegar espalda/hombro a la cobertura mirando paralelo o hacia el muro
        const FVector SnapPos = Hit.ImpactPoint + CoverSurfaceNormal * 46.0f;
        SetActorLocation(FVector(SnapPos.X, GetActorLocation().Z, SnapPos.Z));
        GetCharacterMovement()->bOrientRotationToMovement = false;
        SetActorRotation((-CoverSurfaceNormal).Rotation());
    }
}

void ANuevaLimaCharacter::UpdateCoverSlideMovement(float RightInput, float DeltaTime)
{
    if (FMath::IsNearlyZero(RightInput)) return;

    // Tangente horizontal a lo largo del muro o vehículo
    const FVector Tangent = FVector::CrossProduct(CoverSurfaceNormal, FVector::UpVector).GetSafeNormal();
    const FVector CheckPos = GetActorLocation() + Tangent * (RightInput * 55.0f);

    FHitResult WallCheck;
    FCollisionQueryParams Params;
    Params.AddIgnoredActor(this);

    // Solo desliza si la cobertura continúa en esa dirección (evita salirse accidentalmente del borde)
    if (GetWorld()->LineTraceSingleByChannel(WallCheck, CheckPos, CheckPos - CoverSurfaceNormal * 90.0f, ECC_Visibility, Params))
    {
        CoverSurfaceNormal = WallCheck.ImpactNormal;
        AddMovementInput(Tangent, RightInput * 0.75f);
    }
}

void ANuevaLimaCharacter::HandleAimStarted()
{
    bIsPeekingToAim = true;
    if (CurrentState == ELimaLocomotionState::InCover)
    {
        UnCrouch(); // Asoma por encima o por el borde para disparar
    }
    bUseControllerRotationYaw = true;
}

void ANuevaLimaCharacter::HandleAimCompleted()
{
    bIsPeekingToAim = false;
    if (CurrentState == ELimaLocomotionState::InCover)
    {
        Crouch(); // Regresa a posición protegida
    }
    bUseControllerRotationYaw = false;
}

void ANuevaLimaCharacter::HandleInteractVehicle()
{
    if (CurrentState == ELimaLocomotionState::Driving && CurrentVehicle)
    {
        // Salir del vehículo por la puerta del conductor
        const FVector ExitOffset = CurrentVehicle->GetActorRightVector() * -190.0f + FVector(0.0f, 0.0f, 80.0f);
        DetachFromActor(FDetachmentTransformRules::KeepWorldTransform);
        SetActorLocation(CurrentVehicle->GetActorLocation() + ExitOffset, true);
        SetActorEnableCollision(true);
        SetActorHiddenInGame(false);
        GetCharacterMovement()->SetMovementMode(MOVE_Walking);
        CurrentVehicle->OnDriverExited(this);
        CurrentVehicle = nullptr;
        CurrentState = ELimaLocomotionState::FreeMove;
        return;
    }

    // Buscar vehículo más cercano en un radio de 3.2m
    TArray<FHitResult> Overlaps;
    const FVector Loc = GetActorLocation();
    if (GetWorld()->SweepMultiByChannel(Overlaps, Loc, Loc, FQuat::Identity,
        ECC_Vehicle, FCollisionShape::MakeSphere(320.0f)))
    {
        for (const FHitResult& Hit : Overlaps)
        {
            if (ALimaVehicleBase* Vehicle = Cast<ALimaVehicleBase>(Hit.GetActor()))
            {
                CurrentVehicle = Vehicle;
                CurrentState = ELimaLocomotionState::Driving;
                SetActorHiddenInGame(true);
                SetActorEnableCollision(false);
                GetCharacterMovement()->DisableMovement();
                AttachToActor(Vehicle, FAttachmentTransformRules::SnapToTargetNotIncludingScale);
                Vehicle->OnDriverEntered(this);

                // Reportar robo vehicular al sistema de búsqueda (mayor gravedad si es patrullero)
                if (UWantedSystemSubsystem* WantedSys = GetWorld()->GetSubsystem<UWantedSystemSubsystem>())
                {
                    WantedSys->ReportCrime(
                        Vehicle->bIsPoliceVehicle ? ECrimeType::StealingPoliceUnit : ECrimeType::VehicleTheft,
                        Loc, this);
                }
                break;
            }
        }
    }
}

float ANuevaLimaCharacter::TakeDamage(float DamageAmount, FDamageEvent const& DamageEvent,
    AController* EventInstigator, AActor* DamageCauser)
{
    float FinalDamage = DamageAmount;
    if (CurrentState == ELimaLocomotionState::InCover && !bIsPeekingToAim && DamageCauser)
    {
        const FVector DirToAttacker = (DamageCauser->GetActorLocation() - GetActorLocation()).GetSafeNormal();
        if (FVector::DotProduct(DirToAttacker, -CoverSurfaceNormal) > 0.2f)
        {
            FinalDamage *= CoverDamageMultiplier; // Cobertura efectiva contra fuego frontal
        }
    }
    return Super::TakeDamage(FinalDamage, DamageEvent, EventInstigator, DamageCauser);
}`,
  },
  {
    id: 'wanted_h',
    filename: 'WantedSystem/WantedSystemSubsystem.h',
    module: 'WantedSystem',
    summary: 'Gestor del Nivel de Búsqueda (5 niveles): detección de crímenes, escalado de Serenazgo a SUAT/Helicópteros y enfriamiento por pérdida de línea de visión.',
    code: `#pragma once

#include "CoreMinimal.h"
#include "Subsystems/WorldSubsystem.h"
#include "WantedSystemSubsystem.generated.h"

UENUM(BlueprintType)
enum class ECrimeType : uint8
{
    Assault          UMETA(DisplayName = "Pelea Callejera"),
    WeaponDischarge  UMETA(DisplayName = "Disparos en Vía Pública"),
    VehicleTheft     UMETA(DisplayName = "Robo de Vehículo"),
    StealingPoliceUnit UMETA(DisplayName = "Robo de Patrullero"),
    OfficerDown      UMETA(DisplayName = "Agresión a Autoridad")
};

UENUM(BlueprintType)
enum class EPoliceResponseTier : uint8
{
    None             = 0,
    SerenazgoLocal   = 1, // Nivel 1: Serenazgo municipal y patrulleros ligeros
    PNPNational      = 2, // Nivel 2: Policía Nacional y persecución activa
    PNPRoadblocks    = 3, // Nivel 3: Bloqueos en avenidas principales y motos PNP
    SUATTactical     = 4, // Nivel 4: Escuadrón de Emergencia y blindados SUAT
    SpecialForcesHeli= 5  // Nivel 5: Fuerzas Especiales y helicópteros con reflector
};

DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams(FOnWantedLevelChanged, int32, NewStars, EPoliceResponseTier, Tier);
DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams(FOnLineOfSightStateChanged, bool, bInSight, float, CooldownAlpha);

UCLASS()
class NUEVALIMA_API UWantedSystemSubsystem : public UTickableWorldSubsystem
{
    GENERATED_BODY()

public:
    virtual void Tick(float DeltaTime) override;
    virtual TStatId GetStatId() const override;

    UFUNCTION(BlueprintCallable, Category = "Lima|Wanted")
    void ReportCrime(ECrimeType Crime, FVector Location, AActor* Perpetrator);

    UFUNCTION(BlueprintCallable, Category = "Lima|Wanted")
    void SetPlayerInsideHideZone(bool bInsideAlleyOrGarage);

    UFUNCTION(BlueprintCallable, Category = "Lima|Wanted")
    void RegisterPoliceUnit(AActor* PoliceActor);

    UFUNCTION(BlueprintCallable, Category = "Lima|Wanted")
    void ClearWantedLevel();

    UPROPERTY(BlueprintAssignable, Category = "Lima|Wanted")
    FOnWantedLevelChanged OnWantedLevelChanged;

    UPROPERTY(BlueprintAssignable, Category = "Lima|Wanted")
    FOnLineOfSightStateChanged OnLineOfSightStateChanged;

private:
    int32 WantedStars = 0;
    float CrimeHeatScore = 0.0f;
    float CooldownElapsed = 0.0f;
    float BaseCooldownDuration = 14.0f; // Segundos fuera de línea de visión para limpiar búsqueda
    bool bAnyUnitHasLineOfSight = false;
    bool bInStealthHideZone = false; // Callejones de cerros o estacionamientos subterráneos

    UPROPERTY()
    TArray<TWeakObjectPtr<AActor>> ActivePoliceUnits;

    void RecalculateStarsAndTier();
    bool EvaluatePoliceLineOfSight(const APawn* PlayerPawn);
    void DispatchReinforcementsForTier(EPoliceResponseTier Tier, const FVector& LastKnownLocation);
};`,
  },
  {
    id: 'wanted_cpp',
    filename: 'WantedSystem/WantedSystemSubsystem.cpp',
    module: 'WantedSystem',
    summary: 'Implementación del subsistema policial: acumulación de heat por crimen, despacho táctico por niveles (Serenazgo → SUAT) y Raycast de Línea de Visión.',
    code: `#include "WantedSystem/WantedSystemSubsystem.h"
#include "Kismet/GameplayStatics.h"
#include "Engine/World.h"

TStatId UWantedSystemSubsystem::GetStatId() const
{
    RETURN_QUICK_DECLARE_CYCLE_STAT(UWantedSystemSubsystem, STATGROUP_Tickables);
}

void UWantedSystemSubsystem::ReportCrime(ECrimeType Crime, FVector Location, AActor* Perpetrator)
{
    float HeatDelta = 15.0f;
    int32 MinStars = 1;

    switch (Crime)
    {
        case ECrimeType::Assault:            HeatDelta = 18.0f; MinStars = 1; break;
        case ECrimeType::WeaponDischarge:    HeatDelta = 28.0f; MinStars = 1; break;
        case ECrimeType::VehicleTheft:       HeatDelta = 35.0f; MinStars = 1; break;
        case ECrimeType::StealingPoliceUnit: HeatDelta = 65.0f; MinStars = 2; break;
        case ECrimeType::OfficerDown:        HeatDelta = 90.0f; MinStars = 3; break;
    }

    CrimeHeatScore = FMath::Clamp(CrimeHeatScore + HeatDelta, 0.0f, 500.0f);
    WantedStars = FMath::Max(WantedStars, MinStars);
    CooldownElapsed = 0.0f;
    bAnyUnitHasLineOfSight = true;

    RecalculateStarsAndTier();
    DispatchReinforcementsForTier(static_cast<EPoliceResponseTier>(WantedStars), Location);
}

void UWantedSystemSubsystem::RecalculateStarsAndTier()
{
    const int32 PrevStars = WantedStars;
    if (CrimeHeatScore >= 400.0f)      WantedStars = 5;
    else if (CrimeHeatScore >= 280.0f) WantedStars = 4;
    else if (CrimeHeatScore >= 170.0f) WantedStars = 3;
    else if (CrimeHeatScore >= 85.0f)  WantedStars = 2;
    else if (CrimeHeatScore > 0.0f)    WantedStars = 1;
    else                               WantedStars = 0;

    if (WantedStars != PrevStars)
    {
        OnWantedLevelChanged.Broadcast(WantedStars, static_cast<EPoliceResponseTier>(WantedStars));
    }
}

void UWantedSystemSubsystem::Tick(float DeltaTime)
{
    Super::Tick(DeltaTime);
    if (WantedStars <= 0) return;

    const APawn* PlayerPawn = UGameplayStatics::GetPlayerPawn(GetWorld(), 0);
    if (!PlayerPawn) return;

    bAnyUnitHasLineOfSight = EvaluatePoliceLineOfSight(PlayerPawn);

    if (!bAnyUnitHasLineOfSight)
    {
        // Si el jugador se esconde en callejones de cerros o sótanos, el enfriamiento es 2.2x más rápido
        const float SpeedMult = bInStealthHideZone ? 2.2f : 1.0f;
        const float RequiredTime = BaseCooldownDuration + (WantedStars * 2.5f);
        CooldownElapsed += DeltaTime * SpeedMult;

        const float Alpha = FMath::Clamp(CooldownElapsed / RequiredTime, 0.0f, 1.0f);
        OnLineOfSightStateChanged.Broadcast(false, Alpha);

        if (CooldownElapsed >= RequiredTime)
        {
            ClearWantedLevel();
        }
    }
    else
    {
        CooldownElapsed = FMath::Max(0.0f, CooldownElapsed - DeltaTime * 0.8f);
        OnLineOfSightStateChanged.Broadcast(true, 0.0f);
    }
}

bool UWantedSystemSubsystem::EvaluatePoliceLineOfSight(const APawn* PlayerPawn)
{
    const FVector TargetLoc = PlayerPawn->GetActorLocation() + FVector(0.0f, 0.0f, 65.0f);
    FCollisionQueryParams Params;
    Params.AddIgnoredActor(PlayerPawn);

    for (int32 i = ActivePoliceUnits.Num() - 1; i >= 0; --i)
    {
        AActor* Unit = ActivePoliceUnits[i].Get();
        if (!IsValid(Unit))
        {
            ActivePoliceUnits.RemoveAtSwap(i);
            continue;
        }

        const float DistSq = FVector::DistSquared(Unit->GetActorLocation(), TargetLoc);
        if (DistSq > FMath::Square(14500.0f)) continue; // 145 metros de rango visual máximo

        FHitResult Hit;
        const FVector EyeLoc = Unit->GetActorLocation() + FVector(0.0f, 0.0f, 75.0f);
        if (!GetWorld()->LineTraceSingleByChannel(Hit, EyeLoc, TargetLoc, ECC_Visibility, Params))
        {
            return true; // Línea de visión directa confirmada
        }
    }
    return false;
}

void UWantedSystemSubsystem::SetPlayerInsideHideZone(bool bInsideAlleyOrGarage)
{
    bInStealthHideZone = bInsideAlleyOrGarage;
}

void UWantedSystemSubsystem::RegisterPoliceUnit(AActor* PoliceActor)
{
    if (IsValid(PoliceActor))
    {
        ActivePoliceUnits.AddUnique(PoliceActor);
    }
}

void UWantedSystemSubsystem::ClearWantedLevel()
{
    WantedStars = 0;
    CrimeHeatScore = 0.0f;
    CooldownElapsed = 0.0f;
    bAnyUnitHasLineOfSight = false;
    OnWantedLevelChanged.Broadcast(0, EPoliceResponseTier::None);
}

void UWantedSystemSubsystem::DispatchReinforcementsForTier(EPoliceResponseTier Tier, const FVector& LastKnownLocation)
{
    // Conecta con ALimaPoliceSpawner para instanciar unidades según el nivel:
    // Tier 1: Serenazgo | Tier 2-3: Patrulleros PNP + Motos + Bloqueos | Tier 4: SUAT | Tier 5: Fuerzas Especiales + Heli
}`,
  },
  {
    id: 'cam_aim_h',
    filename: 'Player/LimaCombatCameraComponent.h',
    module: 'Player',
    summary: 'Cámara dinámica sobre el hombro (SpringArm), transición FOV 90°→65°, cambio de hombro, retícula reactiva y Soft Lock-on al torso.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20)
#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "LimaCombatCameraComponent.generated.h"

class USpringArmComponent;
class UCameraComponent;
class ACharacter;

DECLARE_DYNAMIC_MULTICAST_DELEGATE_ThreeParams(FOnReticleStateChanged, bool, bEnemyUnderCrosshair, float, SpreadAngle, bool, bHitConfirmed);

UCLASS(ClassGroup=(Lima), meta=(BlueprintSpawnableComponent))
class NUEVALIMA_API ULimaCombatCameraComponent : public UActorComponent
{
    GENERATED_BODY()

public:
    ULimaCombatCameraComponent();

    virtual void TickComponent(float DeltaTime, ELevelTick TickType, FActorComponentTickFunction* ThisTickFunction) override;

    UFUNCTION(BlueprintCallable, Category = "Lima|Camera")
    void SetAiming(bool bNewAiming);

    UFUNCTION(BlueprintCallable, Category = "Lima|Camera")
    void ToggleShoulderSide();

    UFUNCTION(BlueprintCallable, Category = "Lima|Camera")
    void NotifyHitMarker(bool bHeadshot);

    UPROPERTY(BlueprintAssignable, Category = "Lima|UI")
    FOnReticleStateChanged OnReticleStateChanged;

protected:
    UPROPERTY(EditDefaultsOnly, Category = "Lima|Camera")
    float ExploreFOV = 90.0f;

    UPROPERTY(EditDefaultsOnly, Category = "Lima|Camera")
    float AimFOV = 65.0f;

    UPROPERTY(EditDefaultsOnly, Category = "Lima|Camera")
    float ExploreArmLength = 340.0f;

    UPROPERTY(EditDefaultsOnly, Category = "Lima|Camera")
    float AimArmLength = 155.0f;

    UPROPERTY(EditDefaultsOnly, Category = "Lima|Camera")
    float RightShoulderOffsetY = 62.0f;

    UPROPERTY(EditDefaultsOnly, Category = "Lima|Camera")
    float InterpSpeed = 12.0f;

    UPROPERTY(EditDefaultsOnly, Category = "Lima|SoftLock")
    bool bSoftLockEnabled = true;

    UPROPERTY(EditDefaultsOnly, Category = "Lima|SoftLock")
    float SoftLockMaxDistance = 8500.0f;

    UPROPERTY(EditDefaultsOnly, Category = "Lima|SoftLock")
    float SoftLockConeDegrees = 26.0f;

private:
    bool bIsAiming = false;
    bool bRightShoulder = true;
    float CurrentShoulderY = 62.0f;

    void TrySoftLockToTorso(ACharacter* OwnerChar);
    bool TraceCrosshairEnemy(ACharacter* OwnerChar) const;
};`,
  },
  {
    id: 'cam_aim_cpp',
    filename: 'Player/LimaCombatCameraComponent.cpp',
    module: 'Player',
    summary: 'Implementación FInterpTo/VInterpTo de cámara OTS, bloqueo bUseControllerRotationYaw, enganche suave al torso y ajuste libre a la cabeza.',
    code: `#include "Player/LimaCombatCameraComponent.h"
#include "GameFramework/Character.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "GameFramework/SpringArmComponent.h"
#include "Camera/CameraComponent.h"
#include "Kismet/KismetMathLibrary.h"
#include "Kismet/GameplayStatics.h"

ULimaCombatCameraComponent::ULimaCombatCameraComponent()
{
    PrimaryComponentTick.bCanEverTick = true;
}

void ULimaCombatCameraComponent::SetAiming(bool bNewAiming)
{
    if (bIsAiming == bNewAiming) return;
    bIsAiming = bNewAiming;

    if (ACharacter* OwnerChar = Cast<ACharacter>(GetOwner()))
    {
        // Bloquea la rotación del personaje hacia la mira al apuntar (estilo GTA V)
        OwnerChar->bUseControllerRotationYaw = bIsAiming;
        OwnerChar->GetCharacterMovement()->bOrientRotationToMovement = !bIsAiming;

        if (bIsAiming && bSoftLockEnabled)
        {
            TrySoftLockToTorso(OwnerChar);
        }
    }
}

void ULimaCombatCameraComponent::ToggleShoulderSide()
{
    bRightShoulder = !bRightShoulder;
}

void ULimaCombatCameraComponent::TickComponent(float DeltaTime, ELevelTick TickType, FActorComponentTickFunction* ThisTickFunction)
{
    Super::TickComponent(DeltaTime, TickType, ThisTickFunction);

    ACharacter* OwnerChar = Cast<ACharacter>(GetOwner());
    if (!OwnerChar) return;

    USpringArmComponent* Boom = OwnerChar->FindComponentByClass<USpringArmComponent>();
    UCameraComponent* Cam = OwnerChar->FindComponentByClass<UCameraComponent>();
    if (!Boom || !Cam) return;

    const float TargetFOV = bIsAiming ? AimFOV : ExploreFOV;
    Cam->SetFieldOfView(FMath::FInterpTo(Cam->FieldOfView, TargetFOV, DeltaTime, InterpSpeed));

    const float TargetArm = bIsAiming ? AimArmLength : ExploreArmLength;
    Boom->TargetArmLength = FMath::FInterpTo(Boom->TargetArmLength, TargetArm, DeltaTime, InterpSpeed);

    const float DesiredY = (bRightShoulder ? 1.0f : -1.0f) * (bIsAiming ? RightShoulderOffsetY * 1.15f : RightShoulderOffsetY * 0.78f);
    CurrentShoulderY = FMath::FInterpTo(CurrentShoulderY, DesiredY, DeltaTime, InterpSpeed);

    const FVector TargetSocketOffset(0.0f, CurrentShoulderY, bIsAiming ? 68.0f : 60.0f);
    Boom->SocketOffset = FMath::VInterpTo(Boom->SocketOffset, TargetSocketOffset, DeltaTime, InterpSpeed);

    const bool bEnemyHover = TraceCrosshairEnemy(OwnerChar);
    const float SpeedNorm = FMath::Clamp(OwnerChar->GetVelocity().Size2D() / 500.0f, 0.0f, 1.0f);
    const float Spread = (bIsAiming ? 0.35f : 1.0f) * (1.2f + SpeedNorm * 3.5f);
    OnReticleStateChanged.Broadcast(bEnemyHover, Spread, false);
}

void ULimaCombatCameraComponent::TrySoftLockToTorso(ACharacter* OwnerChar)
{
    APlayerController* PC = Cast<APlayerController>(OwnerChar->GetController());
    UCameraComponent* Cam = OwnerChar->FindComponentByClass<UCameraComponent>();
    if (!PC || !Cam) return;

    const FVector CamLoc = Cam->GetComponentLocation();
    const FVector CamFwd = Cam->GetForwardVector();
    const float MinCos = FMath::Cos(FMath::DegreesToRadians(SoftLockConeDegrees));

    TArray<AActor*> Candidates;
    UGameplayStatics::GetAllActorsWithTag(GetWorld(), FName("LimaEnemy"), Candidates);

    AActor* BestTarget = nullptr;
    float BestDot = MinCos;

    for (AActor* Candidate : Candidates)
    {
        const FVector TorsoLoc = Candidate->GetActorLocation() + FVector(0.0f, 0.0f, 45.0f);
        const float Dist = FVector::Dist(CamLoc, TorsoLoc);
        if (Dist > SoftLockMaxDistance) continue;

        const float Dot = FVector::DotProduct(CamFwd, (TorsoLoc - CamLoc).GetSafeNormal());
        if (Dot > BestDot)
        {
            FHitResult Hit;
            FCollisionQueryParams Params;
            Params.AddIgnoredActor(OwnerChar);
            if (!GetWorld()->LineTraceSingleByChannel(Hit, CamLoc, TorsoLoc, ECC_Visibility, Params) || Hit.GetActor() == Candidate)
            {
                BestDot = Dot;
                BestTarget = Candidate;
            }
        }
    }

    if (BestTarget)
    {
        // Enganche inicial al torso; el jugador puede subir manualmente hacia la cabeza
        const FVector TorsoTarget = BestTarget->GetActorLocation() + FVector(0.0f, 0.0f, 45.0f);
        const FRotator LookRot = UKismetMathLibrary::FindLookAtRotation(CamLoc, TorsoTarget);
        PC->SetControlRotation(FRotator(LookRot.Pitch, LookRot.Yaw, 0.0f));
    }
}

bool ULimaCombatCameraComponent::TraceCrosshairEnemy(ACharacter* OwnerChar) const
{
    UCameraComponent* Cam = OwnerChar->FindComponentByClass<UCameraComponent>();
    if (!Cam) return false;

    FHitResult Hit;
    FCollisionQueryParams Params;
    Params.AddIgnoredActor(OwnerChar);
    const FVector Start = Cam->GetComponentLocation() + Cam->GetForwardVector() * 140.0f;
    const FVector End = Start + Cam->GetForwardVector() * 15000.0f;

    if (GetWorld()->LineTraceSingleByChannel(Hit, Start, End, ECC_Visibility, Params))
    {
        return Hit.GetActor() && Hit.GetActor()->ActorHasTag(FName("LimaEnemy"));
    }
    return false;
}`,
  },
  {
    id: 'wheel_umg_cpp',
    filename: 'UI/LimaWeaponWheelWidget.h / .cpp',
    module: 'UI',
    summary: 'Rueda radial UMG de 8 categorías con TimeDilation = 0.25f, filtro de audio paso bajo, selección vectorial 2D (Atan2) y HUD minimalista en esquinas.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20 / UMG)
#pragma once

#include "CoreMinimal.h"
#include "Blueprint/UserWidget.h"
#include "Kismet/GameplayStatics.h"
#include "Sound/SoundMix.h"
#include "LimaWeaponWheelWidget.generated.h"

UENUM(BlueprintType)
enum class ELimaWeaponCategory : uint8
{
    Melee       UMETA(DisplayName = "Cuerpo a Cuerpo"),
    Pistol      UMETA(DisplayName = "Pistolas"),
    SMG         UMETA(DisplayName = "Subfusiles"),
    Shotgun     UMETA(DisplayName = "Escopetas"),
    Assault     UMETA(DisplayName = "Rifles de Asalto"),
    Sniper      UMETA(DisplayName = "Francotiradores"),
    Heavy       UMETA(DisplayName = "Armamento Pesado"),
    Throwable   UMETA(DisplayName = "Arrojadizos")
};

UCLASS()
class NUEVALIMA_API ULimaWeaponWheelWidget : public UUserWidget
{
    GENERATED_BODY()

public:
    UFUNCTION(BlueprintCallable, Category = "Lima|WeaponWheel")
    void OpenWheel()
    {
        SetVisibility(ESlateVisibility::Visible);
        UGameplayStatics::SetGlobalTimeDilation(GetWorld(), 0.25f); // Bullet Time sin congelar el mundo
        if (BulletTimeSoundMix)
        {
            // Aplica filtro paso bajo (Low-Pass EQ 480 Hz) al audio ambiental de Lima
            UGameplayStatics::PushSoundMixModifier(GetWorld(), BulletTimeSoundMix);
        }
    }

    UFUNCTION(BlueprintCallable, Category = "Lima|WeaponWheel")
    void CloseWheelAndEquip()
    {
        UGameplayStatics::SetGlobalTimeDilation(GetWorld(), 1.0f);
        if (BulletTimeSoundMix)
        {
            UGameplayStatics::PopSoundMixModifier(GetWorld(), BulletTimeSoundMix);
        }
        OnWeaponCategoryConfirmed(ActiveCategory, SubWeaponIndex);
        SetVisibility(ESlateVisibility::Collapsed);
    }

    // Selección radial con Vector 2D del ratón o Stick derecho (Atan2)
    UFUNCTION(BlueprintCallable, Category = "Lima|WeaponWheel")
    void UpdateSelectionFromVector2D(const FVector2D& InputVector)
    {
        if (InputVector.Size() < 0.22f) return;
        float AngleDeg = FMath::RadiansToDegrees(FMath::Atan2(InputVector.Y, InputVector.X)) + 90.0f;
        if (AngleDeg < 0.0f) AngleDeg += 360.0f;

        const int32 SectorIndex = FMath::FloorToInt(FMath::Fmod(AngleDeg + 22.5f, 360.0f) / 45.0f);
        ActiveCategory = static_cast<ELimaWeaponCategory>(FMath::Clamp(SectorIndex, 0, 7));
        SubWeaponIndex = 0;
        RefreshCenterWeaponStats(ActiveCategory, SubWeaponIndex);
    }

    // Cicla entre múltiples armas de la misma categoría (ej. Bate <-> Pata de Cabra)
    UFUNCTION(BlueprintCallable, Category = "Lima|WeaponWheel")
    void CycleWeaponInCategory(int32 Direction, int32 CategoryWeaponCount)
    {
        if (CategoryWeaponCount <= 1) return;
        SubWeaponIndex = (SubWeaponIndex + Direction + CategoryWeaponCount) % CategoryWeaponCount;
        RefreshCenterWeaponStats(ActiveCategory, SubWeaponIndex);
    }

protected:
    UPROPERTY(EditDefaultsOnly, Category = "Lima|Audio")
    TObjectPtr<USoundMix> BulletTimeSoundMix;

    UPROPERTY(BlueprintReadOnly, Category = "Lima|WeaponWheel")
    ELimaWeaponCategory ActiveCategory = ELimaWeaponCategory::Pistol;

    UPROPERTY(BlueprintReadOnly, Category = "Lima|WeaponWheel")
    int32 SubWeaponIndex = 0;

    UFUNCTION(BlueprintImplementableEvent, Category = "Lima|WeaponWheel")
    void RefreshCenterWeaponStats(ELimaWeaponCategory Category, int32 VariantIdx);

    UFUNCTION(BlueprintImplementableEvent, Category = "Lima|WeaponWheel")
    void OnWeaponCategoryConfirmed(ELimaWeaponCategory Category, int32 VariantIdx);
};`,
  },
  {
    id: 'interior_streaming_cpp',
    filename: 'World_Districts/LimaSeamlessInteriorVolume.h / .cpp',
    module: 'World_Districts',
    summary: 'Interiores abiertos sin pantallas de carga: World Partition Data Layers, puerta física abatible, Auto-Exposure, oclusión de audio e interacción en cajas/bóvedas.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20)
#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Components/BoxComponent.h"
#include "Components/PostProcessComponent.h"
#include "WorldPartition/DataLayer/DataLayerAsset.h"
#include "WorldPartition/DataLayer/DataLayerManager.h"
#include "LimaSeamlessInteriorVolume.generated.h"

UCLASS()
class NUEVALIMA_API ALimaSeamlessInteriorVolume : public AActor
{
    GENERATED_BODY()

public:
    ALimaSeamlessInteriorVolume()
    {
        PreloadTrigger = CreateDefaultSubobject<UBoxComponent>(TEXT("PreloadTrigger"));
        RootComponent = PreloadTrigger;
        PreloadTrigger->SetBoxExtent(FVector(3500.0f, 3500.0f, 800.0f)); // Precarga 35m antes de entrar

        InteriorBounds = CreateDefaultSubobject<UBoxComponent>(TEXT("InteriorBounds"));
        InteriorBounds->SetupAttachment(RootComponent);

        InteriorPostProcess = CreateDefaultSubobject<UPostProcessComponent>(TEXT("InteriorPostProcess"));
        InteriorPostProcess->SetupAttachment(InteriorBounds);
        InteriorPostProcess->bUnbound = false;
        InteriorPostProcess->BlendRadius = 180.0f; // Transición suave de Auto-Exposure al cruzar el umbral
        InteriorPostProcess->Settings.bOverride_AutoExposureBias = true;
        InteriorPostProcess->Settings.AutoExposureBias = 0.85f;
    }

protected:
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        PreloadTrigger->OnComponentBeginOverlap.AddDynamic(this, &ALimaSeamlessInteriorVolume::OnPreloadOverlap);
        InteriorBounds->OnComponentBeginOverlap.AddDynamic(this, &ALimaSeamlessInteriorVolume::OnEnterInterior);
        InteriorBounds->OnComponentEndOverlap.AddDynamic(this, &ALimaSeamlessInteriorVolume::OnExitInterior);
    }

    UPROPERTY(EditInstanceOnly, Category = "Lima|Streaming")
    TObjectPtr<UDataLayerAsset> InteriorDataLayer; // Ej: DL_Polleria_DonLucho / DL_Banco_Centro

    UPROPERTY(EditInstanceOnly, Category = "Lima|Audio")
    TObjectPtr<USoundMix> InteriorOcclusionMix; // Atenúa tráfico exterior cuando la puerta está cerrada

    UPROPERTY(VisibleAnywhere, Category = "Lima|Streaming")
    TObjectPtr<UBoxComponent> PreloadTrigger;

    UPROPERTY(VisibleAnywhere, Category = "Lima|Streaming")
    TObjectPtr<UBoxComponent> InteriorBounds;

    UPROPERTY(VisibleAnywhere, Category = "Lima|Lighting")
    TObjectPtr<UPostProcessComponent> InteriorPostProcess;

    UFUNCTION()
    void OnPreloadOverlap(UPrimitiveComponent* Overlapped, AActor* OtherActor, UPrimitiveComponent* OtherComp,
        int32 OtherBodyIndex, bool bFromSweep, const FHitResult& SweepResult)
    {
        if (!InteriorDataLayer) return;
        if (UDataLayerManager* DLM = UDataLayerManager::GetDataLayerManager(this))
        {
            // Activa props interiores, cajas registradoras y luces Lumen sin cortes ni pantallas de carga
            DLM->SetDataLayerRuntimeState(InteriorDataLayer, EDataLayerRuntimeState::Activated);
        }
    }

    UFUNCTION()
    void OnEnterInterior(UPrimitiveComponent* Overlapped, AActor* OtherActor, UPrimitiveComponent* OtherComp,
        int32 OtherBodyIndex, bool bFromSweep, const FHitResult& SweepResult)
    {
        if (InteriorOcclusionMix)
        {
            UGameplayStatics::PushSoundMixModifier(GetWorld(), InteriorOcclusionMix);
        }
    }

    UFUNCTION()
    void OnExitInterior(UPrimitiveComponent* Overlapped, AActor* OtherActor, UPrimitiveComponent* OtherComp, int32 OtherBodyIndex)
    {
        if (InteriorOcclusionMix)
        {
            UGameplayStatics::PopSoundMixModifier(GetWorld(), InteriorOcclusionMix);
        }
    }
};`,
  },
  {
    id: 'district_2026_h',
    filename: 'World_Districts/Lima2026DistrictDataAsset.h',
    module: 'World_Districts',
    summary: 'PrimaryDataAsset 2026: macro-zonas reales de Lima y Callao, Data Layers de Metro/Obras, presión de tráfico mixto y facción dominante.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20)
#pragma once

#include "CoreMinimal.h"
#include "Engine/DataAsset.h"
#include "WorldPartition/DataLayer/DataLayerAsset.h"
#include "Lima2026DistrictDataAsset.generated.h"

UENUM(BlueprintType)
enum class ELimaMacroZone2026 : uint8
{
    LimaModernaFinanciera UMETA(DisplayName = "Miraflores / San Isidro / Barranco"),
    LimaCentroTradicional UMETA(DisplayName = "Cercado / Gamarra / La Victoria"),
    LimaNorteLaderas      UMETA(DisplayName = "S.M.P. / Plaza Norte / Cerros"),
    CallaoPuertoAeropuerto UMETA(DisplayName = "Puerto del Callao / Nuevo Jorge Chávez")
};

UENUM(BlueprintType)
enum class ELimaFactionDominance : uint8
{
    MunicipalSerenazgo    UMETA(DisplayName = "Serenazgo & Seguridad Privada"),
    GamarraTradeGuilds    UMETA(DisplayName = "Gremios Comerciales & Cobradores de Cupo"),
    PortLogisticsSyndicate UMETA(DisplayName = "Operadores Portuarios & Aduanas Callao"),
    NorthTransportClans   UMETA(DisplayName = "Redes de Transporte & Bandas de Laderas")
};

UCLASS(BlueprintType)
class NUEVALIMA_API ULima2026DistrictDataAsset : public UPrimaryDataAsset
{
    GENERATED_BODY()

public:
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category = "Lima2026|Identidad")
    FText DistrictDisplayName;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category = "Lima2026|Identidad")
    ELimaMacroZone2026 MacroZone = ELimaMacroZone2026::LimaModernaFinanciera;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category = "Lima2026|Facciones")
    ELimaFactionDominance DominantFaction = ELimaFactionDominance::MunicipalSerenazgo;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category = "Lima2026|Infraestructura")
    bool bHasMetropolitanoCorridor = false;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category = "Lima2026|Infraestructura")
    bool bHasActiveRoadworkDetours = false;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category = "Lima2026|Infraestructura")
    TArray<TSoftObjectPtr<UDataLayerAsset>> RequiredTransitDataLayers; // DL_Metro_L1_Viaducto, DL_Metro_L2_Subterraneo

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category = "Lima2026|TraficoMixto", meta=(ClampMin="0.0", ClampMax="1.0"))
    float DeliveryMotoShare = 0.24f;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category = "Lima2026|TraficoMixto", meta=(ClampMin="0.0", ClampMax="1.0"))
    float InformalCombiShare = 0.22f;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category = "Lima2026|TraficoMixto", meta=(ClampMin="0.5", ClampMax="2.5"))
    float RushHourCongestionMultiplier = 1.65f;
};`,
  },
  {
    id: 'mixed_traffic_h',
    filename: 'AI_Traffic/LimaMixedTrafficSubsystem.h',
    module: 'AI_Traffic',
    summary: 'Subsistema MassEntity/Splines 2026: carril segregado del Metropolitano, filtrado entre filas de motos delivery, desvíos por obras y ciclo Hora Punta.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20)
#pragma once

#include "CoreMinimal.h"
#include "Subsystems/WorldSubsystem.h"
#include "LimaMixedTrafficSubsystem.generated.h"

UENUM(BlueprintType)
enum class ELimaTrafficBehaviorMode : uint8
{
    BRTSegregatedCorridor UMETA(DisplayName = "Carril Segregado Metropolitano"),
    DeliveryLaneFilter    UMETA(DisplayName = "Filtrado Entre Filas (Moto Delivery)"),
    CombiStopAndGo        UMETA(DisplayName = "Paradero Dinámico / Correteo"),
    RoadworkDetourBypass  UMETA(DisplayName = "Desvío por Obras Metro L2")
};

USTRUCT(BlueprintType)
struct FLimaRoadworkDetourVolume
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FVector CenterLocation = FVector::ZeroVector;

    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    float AvoidanceRadiusCm = 1400.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString ObraLabel = TEXT("Desvío Línea 2 / Túnel Vial");
};

UCLASS()
class NUEVALIMA_API ULimaMixedTrafficSubsystem : public UTickableWorldSubsystem
{
    GENERATED_BODY()

public:
    virtual void Tick(float DeltaTime) override;
    virtual TStatId GetStatId() const override { RETURN_QUICK_DECLARE_CYCLE_STAT(ULimaMixedTrafficSubsystem, STATGROUP_Tickables); }

    UFUNCTION(BlueprintCallable, Category = "Lima2026|Traffic")
    void RegisterRoadworkDetour(const FLimaRoadworkDetourVolume& Detour);

    UFUNCTION(BlueprintPure, Category = "Lima2026|Traffic")
    float GetCurrentRushHourFactor() const;

    UFUNCTION(BlueprintPure, Category = "Lima2026|Traffic")
    FVector ComputeDetourSteeringOffset(const FVector& VehiclePos, const FVector& ForwardDir) const;

protected:
    UPROPERTY(EditDefaultsOnly, Category = "Lima2026|Traffic")
    float RushHourCycleSeconds = 90.0f;

    UPROPERTY(BlueprintReadOnly, Category = "Lima2026|Traffic")
    TArray<FLimaRoadworkDetourVolume> ActiveRoadworks;

private:
    float ElapsedCycleTime = 0.0f;
};`,
  },
  {
    id: 'realpolitik_econ_h',
    filename: 'Core/LimaRealpolitikEconomySubsystem.h',
    module: 'Core',
    summary: 'Economía Realpolitik 2026: efectivo en Soles vs. Banca Digital/Yape, cobro de cupos en ejes comerciales y reputación con facciones reales.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20)
#pragma once

#include "CoreMinimal.h"
#include "Subsystems/GameInstanceSubsystem.h"
#include "LimaRealpolitikEconomySubsystem.generated.h"

UENUM(BlueprintType)
enum class ELimaPaymentChannel : uint8
{
    EfectivoSoles     UMETA(DisplayName = "Efectivo (Soles)"),
    BancaDigitalYape  UMETA(DisplayName = "Banca Digital / Billetera Móvil")
};

USTRUCT(BlueprintType)
struct FLimaRealpolitikBalance
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    int64 CashSoles = 450;

    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    int64 DigitalBankSoles = 1200;

    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    float CupoExtortionHeat = 0.15f; // Presión en Gamarra / Lima Norte

    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    float CallaoPortClearance = 0.40f; // Acceso logístico Puerto / Jorge Chávez
};

UCLASS()
class NUEVALIMA_API ULimaRealpolitikEconomySubsystem : public UGameInstanceSubsystem
{
    GENERATED_BODY()

public:
    UFUNCTION(BlueprintCallable, Category = "Lima2026|Economia")
    bool TryProcessTransaction(int64 AmountSoles, ELimaPaymentChannel Channel, bool bIsFormalBusiness);

    UFUNCTION(BlueprintCallable, Category = "Lima2026|Economia")
    void ApplyZoneCupoTax(FName DistrictId, int64 GrossRevenue);

    UFUNCTION(BlueprintPure, Category = "Lima2026|Economia")
    const FLimaRealpolitikBalance& GetBalance() const { return CurrentBalance; }

private:
    UPROPERTY(SaveGame)
    FLimaRealpolitikBalance CurrentBalance;
};`,
  },
  {
    id: 'metric_scale_cpp',
    filename: 'Player/LimaMetricScaleSetup.cpp',
    module: 'Player',
    summary: 'Estandarización métrica (1 UE = 1 cm): cápsula 180 cm (R=36, HH=90), boom de cámara OTS, Kill-Z de seguridad y validación de escala sin acumulación.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20)
// Estandarización métrica real: 1 Unreal Unit = 1 cm (Personaje 180 cm vs. Estaciones 340 cm libres)
#include "Player/NuevaLimaCharacter.h"
#include "Components/CapsuleComponent.h"
#include "Components/SkeletalMeshComponent.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "GameFramework/SpringArmComponent.h"
#include "GameFramework/WorldSettings.h"

void ConfigureLimaMetricScale(ANuevaLimaCharacter* Character)
{
    if (!Character) return;

    // 1. Cápsula física acorde a humano real de 1.80 m (180 cm)
    UCapsuleComponent* Capsule = Character->GetCapsuleComponent();
    Capsule->InitCapsuleSize(36.0f, 90.0f); // Diámetro 72 cm, Altura total 180 cm
    Character->SetActorScale3D(FVector::OneVector); // Prohibido escalar el actor raíz

    // 2. Malla alineada al piso exacto de la cápsula sin escalado acumulado
    if (USkeletalMeshComponent* MeshComp = Character->GetMesh())
    {
        MeshComp->SetRelativeLocation(FVector(0.0f, 0.0f, -90.0f));
        MeshComp->SetRelativeRotation(FRotator(0.0f, -90.0f, 0.0f));
        MeshComp->SetRelativeScale3D(FVector::OneVector);
        // Crouched HalfHeight: 56 cm (altura agachado 112 cm, bajo coberturas de 132 cm)
        Character->GetCharacterMovement()->SetCrouchedHalfHeight(56.0f);
    }

    // 3. Locomoción ajustada a velocidades reales en cm/s (6.2 m/s trote, 10.2 m/s sprint)
    if (UCharacterMovementComponent* Move = Character->GetCharacterMovement())
    {
        Move->MaxWalkSpeed = 620.0f;
        Move->MaxWalkSpeedCrouched = 320.0f;
        Move->JumpZVelocity = 520.0f;
        Move->MaxStepHeight = 42.0f; // Sube peldaños del Metropolitano (17x40 cm) sin atascarse
        Move->SetWalkableFloorAngle(48.0f);
    }

    // 4. Camera Boom calibrado para atravesar puertas dobles (220x255 cm) sin clipping
    if (USpringArmComponent* Boom = Character->FindComponentByClass<USpringArmComponent>())
    {
        Boom->TargetArmLength = 310.0f;
        Boom->ProbeSize = 14.0f;
        Boom->ProbeChannel = ECC_Camera;
        Boom->bDoCollisionTest = true; // Evita atravesar techos de estaciones o muros interiores
        Boom->SocketOffset = FVector(0.0f, 52.0f, 64.0f);
    }

    // 5. Seguridad Kill-Z del nivel para rescate ante caídas fuera de geometría
    if (AWorldSettings* WS = Character->GetWorld()->GetWorldSettings())
    {
        WS->KillZ = -3600.0f; // -36 m debajo del nivel del mar Pacífico
        WS->bEnableWorldBoundsChecks = true;
    }
}`,
  },
  {
    id: 'supply_sys_h',
    filename: 'Core/LimaSupplySystemComponent.h',
    module: 'Core',
    summary: 'Sistema independiente de Suministros [U]: catálogo tipado (Botiquín, Chaleco, Munición, Paquete), validación de Soles/capacidad y eventos UMG.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20)
#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "LimaSupplySystemComponent.generated.h"

UENUM(BlueprintType)
enum class ELimaSupplyItemType : uint8
{
    Medkit       UMETA(DisplayName = "Botiquín Clínico (+60 HP)"),
    BallisticVest UMETA(DisplayName = "Chaleco Balístico (+55 Blindaje)"),
    AmmoCrate    UMETA(DisplayName = "Munición Completa (Todas las Armas)"),
    TacticalPack UMETA(DisplayName = "Paquete Táctico Completo")
};

USTRUCT(BlueprintType)
struct FLimaSupplyCatalogEntry
{
    GENERATED_BODY()

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly)
    ELimaSupplyItemType ItemType = ELimaSupplyItemType::Medkit;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly)
    FText DisplayName;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly)
    int32 CostSoles = 80;
};

DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams(FOnSupplyPurchased, ELimaSupplyItemType, ItemType, int32, RemainingCashSoles);
DECLARE_DYNAMIC_MULTICAST_DELEGATE_OneParam(FOnSupplyPurchaseRejected, FText, ReasonMessage);

UCLASS(ClassGroup=(Lima), meta=(BlueprintSpawnableComponent))
class NUEVALIMA_API ULimaSupplySystemComponent : public UActorComponent
{
    GENERATED_BODY()

public:
    UFUNCTION(BlueprintCallable, Category = "Lima|Suministros")
    bool TryPurchaseSupply(ELimaSupplyItemType ItemType, int32& InOutCashSoles, float& InOutHealth, float MaxHealth, float& InOutArmor, float MaxArmor)
    {
        const int32 Cost = GetItemCostSoles(ItemType);
        if (InOutCashSoles < Cost)
        {
            OnSupplyPurchaseRejected.Broadcast(NSLOCTEXT("LimaSupply", "NoFunds", "Efectivo insuficiente para este suministro."));
            return false;
        }

        // Evita cobrar al jugador si el recurso ya está al 100%
        if (ItemType == ELimaSupplyItemType::Medkit && InOutHealth >= MaxHealth - 0.1f)
        {
            OnSupplyPurchaseRejected.Broadcast(NSLOCTEXT("LimaSupply", "FullHP", "Salud al máximo."));
            return false;
        }
        if (ItemType == ELimaSupplyItemType::BallisticVest && InOutArmor >= MaxArmor - 0.1f)
        {
            OnSupplyPurchaseRejected.Broadcast(NSLOCTEXT("LimaSupply", "FullArmor", "Blindaje al máximo."));
            return false;
        }

        InOutCashSoles -= Cost;
        switch (ItemType)
        {
            case ELimaSupplyItemType::Medkit:
                InOutHealth = FMath::Min(MaxHealth, InOutHealth + 60.0f);
                break;
            case ELimaSupplyItemType::BallisticVest:
                InOutArmor = FMath::Min(MaxArmor, InOutArmor + 55.0f);
                break;
            case ELimaSupplyItemType::AmmoCrate:
                RefillAllWeaponReserves();
                break;
            case ELimaSupplyItemType::TacticalPack:
                InOutHealth = MaxHealth;
                InOutArmor = FMath::Min(MaxArmor, InOutArmor + 60.0f);
                RefillAllWeaponReserves();
                break;
        }

        OnSupplyPurchased.Broadcast(ItemType, InOutCashSoles);
        return true;
    }

    UFUNCTION(BlueprintPure, Category = "Lima|Suministros")
    int32 GetItemCostSoles(ELimaSupplyItemType ItemType) const
    {
        switch (ItemType)
        {
            case ELimaSupplyItemType::Medkit:        return 80;
            case ELimaSupplyItemType::BallisticVest: return 120;
            case ELimaSupplyItemType::AmmoCrate:     return 100;
            case ELimaSupplyItemType::TacticalPack:  return 250;
            default: return 100;
        }
    }

    UPROPERTY(BlueprintAssignable, Category = "Lima|Suministros")
    FOnSupplyPurchased OnSupplyPurchased;

    UPROPERTY(BlueprintAssignable, Category = "Lima|Suministros")
    FOnSupplyPurchaseRejected OnSupplyPurchaseRejected;

private:
    void RefillAllWeaponReserves() { /* Sincroniza con ULimaArsenalComponent */ }
};`,
  },
  {
    id: 'supply_ui_h',
    filename: 'UI/LimaSupplyMenuWidget.h',
    module: 'UI',
    summary: 'Widget modal UMG para Suministros [U]: ZOrder=40, foco explícito GameAndUI, cierre Esc/U con FReply::Handled() y bloqueo de botones sin fondos.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20 / UMG)
#pragma once

#include "CoreMinimal.h"
#include "Blueprint/UserWidget.h"
#include "Core/LimaSupplySystemComponent.h"
#include "LimaSupplyMenuWidget.generated.h"

class UButton;

UCLASS()
class NUEVALIMA_API ULimaSupplyMenuWidget : public UUserWidget
{
    GENERATED_BODY()

public:
    static constexpr int32 ModalZOrder = 40; // Por encima de HUD (10) y Rueda de Armas (30)

    UFUNCTION(BlueprintCallable, Category = "Lima|UI")
    void OpenSupplyModal(APlayerController* PC)
    {
        if (!IsInViewport())
        {
            AddToViewport(ModalZOrder);
        }
        SetVisibility(ESlateVisibility::Visible);
        SetIsFocusable(true);

        if (PC)
        {
            FInputModeGameAndUI Mode;
            Mode.SetWidgetToFocus(TakeWidget());
            Mode.SetLockMouseToViewportBehavior(EMouseLockMode::DoNotLock);
            PC->SetInputMode(Mode);
            PC->bShowMouseCursor = true;
        }
        RefreshButtonStates();
    }

    UFUNCTION(BlueprintCallable, Category = "Lima|UI")
    void CloseSupplyModal(APlayerController* PC)
    {
        SetVisibility(ESlateVisibility::Collapsed);
        if (PC)
        {
            FInputModeGameOnly GameMode;
            PC->SetInputMode(GameMode);
            PC->bShowMouseCursor = false;
        }
    }

protected:
    virtual FReply NativeOnKeyDown(const FGeometry& InGeometry, const FKeyEvent& InKeyEvent) override
    {
        const FKey Key = InKeyEvent.GetKey();
        if (Key == EKeys::Escape || Key == EKeys::U)
        {
            CloseSupplyModal(GetOwningPlayer());
            return FReply::Handled();
        }
        return Super::NativeOnKeyDown(InGeometry, InKeyEvent);
    }

    UPROPERTY(meta = (BindWidgetOptional))
    TObjectPtr<UButton> BtnBuyMedkit;

    UPROPERTY(meta = (BindWidgetOptional))
    TObjectPtr<UButton> BtnBuyVest;

    UPROPERTY(meta = (BindWidgetOptional))
    TObjectPtr<UButton> BtnBuyAmmo;

    UPROPERTY(meta = (BindWidgetOptional))
    TObjectPtr<UButton> BtnBuyTacticalPack;

    UFUNCTION(BlueprintImplementableEvent, Category = "Lima|UI")
    void RefreshButtonStates(); // Actualiza SetIsEnabled(Cash >= Cost && !AtMaxCapacity)
};`,
  },
  {
    id: 'world_map_ui_h',
    filename: 'UI/LimaWorldMapWidget.h',
    module: 'UI',
    summary: 'Menú de pausa con Mapa GPS interactivo: conversión WorldToMap/MapToWorld, zoom/pan, filtros de capa y marcador de ruta sobre puentes del Rímac.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20 / UMG)
#pragma once

#include "CoreMinimal.h"
#include "CommonActivatableWidget.h"
#include "LimaWorldMapWidget.generated.h"

USTRUCT(BlueprintType)
struct FLimaMapWaypoint
{
    GENERATED_BODY()

    UPROPERTY(BlueprintReadWrite) FVector2D WorldXZ = FVector2D::ZeroVector;
    UPROPERTY(BlueprintReadWrite) FText DistrictLabel;
    UPROPERTY(BlueprintReadWrite) bool bActive = false;
};

UCLASS()
class NUEVALIMA_API ULimaWorldMapWidget : public UCommonActivatableWidget
{
    GENERATED_BODY()

public:
    UFUNCTION(BlueprintPure, Category = "Lima|Map")
    FVector2D WorldToMap(const FVector& WorldPos, const FVector2D& CanvasSize, float Zoom, const FVector2D& PanWorldXZ) const
    {
        const float BaseScale = FMath::Min(CanvasSize.X / (WorldMax.X - WorldMin.X), CanvasSize.Y / (WorldMax.Y - WorldMin.Y)) * 0.92f;
        const float Scale = BaseScale * Zoom;
        return FVector2D(
            CanvasSize.X * 0.5f + ((WorldPos.X * 0.01f) - PanWorldXZ.X) * Scale,
            CanvasSize.Y * 0.5f + ((WorldPos.Y * 0.01f) - PanWorldXZ.Y) * Scale
        );
    }

    UFUNCTION(BlueprintPure, Category = "Lima|Map")
    FVector MapToWorld(const FVector2D& MapPx, const FVector2D& CanvasSize, float Zoom, const FVector2D& PanWorldXZ) const
    {
        const float BaseScale = FMath::Min(CanvasSize.X / (WorldMax.X - WorldMin.X), CanvasSize.Y / (WorldMax.Y - WorldMin.Y)) * 0.92f;
        const float Scale = BaseScale * Zoom;
        const float WorldXm = PanWorldXZ.X + (MapPx.X - CanvasSize.X * 0.5f) / Scale;
        const float WorldZm = PanWorldXZ.Y + (MapPx.Y - CanvasSize.Y * 0.5f) / Scale;
        return FVector(WorldXm * 100.0f, WorldZm * 100.0f, 0.0f);
    }

    UFUNCTION(BlueprintCallable, Category = "Lima|Map")
    void PlaceCustomWaypoint(const FVector& WorldPos, const FText& District)
    {
        ActiveWaypoint.WorldXZ = FVector2D(WorldPos.X * 0.01f, WorldPos.Y * 0.01f);
        ActiveWaypoint.DistrictLabel = District;
        ActiveWaypoint.bActive = true;
        OnWaypointUpdated(ActiveWaypoint);
    }

protected:
    UPROPERTY(EditDefaultsOnly, Category = "Lima|Map")
    FVector2D WorldMin = FVector2D(-460.0f, -910.0f);

    UPROPERTY(EditDefaultsOnly, Category = "Lima|Map")
    FVector2D WorldMax = FVector2D(520.0f, 420.0f);

    UPROPERTY(BlueprintReadOnly, Category = "Lima|Map")
    FLimaMapWaypoint ActiveWaypoint;

    UFUNCTION(BlueprintImplementableEvent, Category = "Lima|Map")
    void OnWaypointUpdated(const FLimaMapWaypoint& Waypoint);
};`,
  },
  {
    id: 'contextual_npc_ai_h',
    filename: 'AI_Traffic/LimaContextualNpcAI.h',
    module: 'AI_Traffic',
    summary: 'IA contextual no hostil por defecto: ciudadanos, comerciantes y pandillas escalan solo ante apuntado prolongado, disparos o agresión, con enfriamiento gradual.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20 / AI)
#pragma once

#include "CoreMinimal.h"
#include "AIController.h"
#include "Perception/AIPerceptionComponent.h"
#include "LimaContextualNpcAI.generated.h"

UENUM(BlueprintType)
enum class ELimaNpcRole : uint8 { Citizen, Merchant, Gang, Police, SUAT };

UENUM(BlueprintType)
enum class ELimaNpcBehaviorState : uint8 { Peaceful, Curious, Fleeing, Defensive, Hostile };

UCLASS()
class NUEVALIMA_API ALimaContextualNpcAIController : public AAIController
{
    GENERATED_BODY()

public:
    UFUNCTION(BlueprintCallable, Category = "Lima|NPC")
    void EvaluateContextStimulus(bool bPlayerAimingAtMe, bool bNearbyGunfire, bool bDirectlyAttacked, float DeltaTime)
    {
        if (Role == ELimaNpcRole::Police || Role == ELimaNpcRole::SUAT) return; // Regido por UWantedSystemSubsystem

        if (bDirectlyAttacked)
        {
            AlertScore = 100.0f;
            BehaviorState = (Role == ELimaNpcRole::Gang) ? ELimaNpcBehaviorState::Hostile : ELimaNpcBehaviorState::Fleeing;
            return;
        }

        if (bNearbyGunfire)
        {
            AlertScore = FMath::Min(100.0f, AlertScore + 48.0f * DeltaTime);
            BehaviorState = (Role == ELimaNpcRole::Gang) ? ELimaNpcBehaviorState::Defensive : ELimaNpcBehaviorState::Fleeing;
        }
        else if (bPlayerAimingAtMe)
        {
            AlertScore = FMath::Min(100.0f, AlertScore + 34.0f * DeltaTime);
            if (AlertScore >= 72.0f)
                BehaviorState = (Role == ELimaNpcRole::Gang) ? ELimaNpcBehaviorState::Hostile : ELimaNpcBehaviorState::Fleeing;
            else if (AlertScore >= 25.0f)
                BehaviorState = ELimaNpcBehaviorState::Curious;
        }
        else
        {
            AlertScore = FMath::Max(0.0f, AlertScore - 16.0f * DeltaTime);
            if (AlertScore < 18.0f) BehaviorState = ELimaNpcBehaviorState::Peaceful;
        }
    }

protected:
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|NPC")
    ELimaNpcRole Role = ELimaNpcRole::Citizen;

    UPROPERTY(BlueprintReadOnly, Category = "Lima|NPC")
    ELimaNpcBehaviorState BehaviorState = ELimaNpcBehaviorState::Peaceful;

    UPROPERTY(BlueprintReadOnly, Category = "Lima|NPC")
    float AlertScore = 0.0f;
};`,
  },
  {
    id: 'opening_cinematic_h',
    filename: 'World_Districts/LimaOpeningCinematicDirector.h',
    module: 'World_Districts',
    summary: 'Director de secuencia de apertura: 3 planos continuos (Costa Verde → Vía Expresa → Miraflores) con barras letterbox y transición fluida hacia la cámara jugable.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20 / LevelSequence)
#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "LimaOpeningCinematicDirector.generated.h"

class ULevelSequence;
class ULevelSequencePlayer;

UCLASS()
class NUEVALIMA_API ALimaOpeningCinematicDirector : public AActor
{
    GENERATED_BODY()

public:
    UFUNCTION(BlueprintCallable, Category = "Lima|Cinematic")
    void PlayOpeningSequence(APlayerController* PC)
    {
        if (!PC) return;
        bIsPlaying = true;
        ElapsedTime = 0.0f;
        PC->SetIgnoreMoveInput(true);
        OnShotCaptionChanged(NSLOCTEXT("LimaCine", "Shot1", "Costa Verde · Bruma del Pacífico y Acantilados"));
    }

    UFUNCTION(BlueprintCallable, Category = "Lima|Cinematic")
    void SkipToGameplay(APlayerController* PC)
    {
        if (!PC || !bIsPlaying) return;
        bIsPlaying = false;
        PC->SetIgnoreMoveInput(false);
        // Transición sin cortes negros hacia el SpringArm de ANuevaLimaCharacter
        PC->SetViewTargetWithBlend(PC->GetPawn(), 1.15f, VTBlend_Cubic);
        OnCinematicFinished();
    }

protected:
    UPROPERTY(EditDefaultsOnly, Category = "Lima|Cinematic")
    TObjectPtr<ULevelSequence> IntroSequenceAsset;

    UPROPERTY(BlueprintReadOnly, Category = "Lima|Cinematic")
    bool bIsPlaying = false;

    float ElapsedTime = 0.0f;

    UFUNCTION(BlueprintImplementableEvent, Category = "Lima|Cinematic")
    void OnShotCaptionChanged(const FText& Caption);

    UFUNCTION(BlueprintImplementableEvent, Category = "Lima|Cinematic")
    void OnCinematicFinished();
};`,
  },
  {
    id: 'phys_anim_h',
    filename: 'Player/LimaPhysicalAnimationComponent.h',
    module: 'Player',
    summary: 'Físicas avanzadas de animación y terreno: PhysicalAnimation para impactos (stagger), IK en escaleras de cerros y fricción diferenciada por superficie.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20 / ChaosPhysics)
#pragma once

#include "CoreMinimal.h"
#include "PhysicsEngine/PhysicalAnimationComponent.h"
#include "LimaPhysicalAnimationComponent.generated.h"

UENUM(BlueprintType)
enum class ELimaSurfacePhysics : uint8 { WetAsphalt, DryAsphalt, DirtSlope, GravelBeach, RimacBridge };

UCLASS(ClassGroup=(Lima), meta=(BlueprintSpawnableComponent))
class NUEVALIMA_API ULimaPhysicalAnimationComponent : public UPhysicalAnimationComponent
{
    GENERATED_BODY()

public:
    UFUNCTION(BlueprintCallable, Category = "Lima|Physics")
    void ApplyBallisticHitStagger(FName BoneName, const FVector& ImpulseDir, float Strength = 1800.0f)
    {
        if (USkeletalMeshComponent* Mesh = GetSkeletalMesh())
        {
            FPhysicalAnimationData Profile;
            Profile.bIsLocalSimulation = true;
            Profile.OrientationStrength = 420.0f;
            Profile.AngularVelocityStrength = 80.0f;
            ApplyPhysicalAnimationProfileBelow(FName("spine_01"), FName("HitStagger"), true);
            Mesh->AddImpulse(ImpulseDir.GetSafeNormal() * Strength, BoneName, true);
        }
    }

    UFUNCTION(BlueprintPure, Category = "Lima|Physics")
    float GetTireGripForSurface(ELimaSurfacePhysics Surface) const
    {
        switch (Surface)
        {
            case ELimaSurfacePhysics::WetAsphalt:  return 0.78f;
            case ELimaSurfacePhysics::DirtSlope:   return 0.62f;
            case ELimaSurfacePhysics::GravelBeach: return 0.56f;
            case ELimaSurfacePhysics::RimacBridge: return 0.92f;
            default:                               return 1.00f;
        }
    }
};`,
  },
  {
    id: 'build_cs',
    filename: 'NuevaLima.Build.cs',
    module: 'Core',
    summary: 'Configuración de módulos UE 5.4+ para mundo abierto, Landscape, PCG, ProceduralMesh, EnhancedInput, UMG, World Partition y navegación.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+
using UnrealBuildTool;

public class NuevaLima : ModuleRules
{
    public NuevaLima(ReadOnlyTargetRules Target) : base(Target)
    {
        PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
        CppStandard = CppStandardVersion.Cpp20;

        PublicDependencyModuleNames.AddRange(new string[]
        {
            "Core",
            "CoreUObject",
            "Engine",
            "InputCore",
            "EnhancedInput",
            "UMG",
            "Slate",
            "SlateCore",
            "PCG",
            "Landscape",
            "ProceduralMeshComponent",
            "AIModule",
            "NavigationSystem",
            "MassEntity",
            "MassCommon",
            "MassMovement",
            "StructUtils"
        });

        PrivateDependencyModuleNames.AddRange(new string[]
        {
            "RenderCore",
            "RHI",
            "GameplayTags"
        });

        if (Target.bBuildEditor)
        {
            PrivateDependencyModuleNames.AddRange(new string[]
            {
                "UnrealEd",
                "LandscapeEditor"
            });
        }
    }
}`,
  },
  {
    id: 'district_types_h',
    filename: 'World_Districts/LimaDistrictTypes.h',
    module: 'World_Districts',
    summary: 'Tipos compartidos de los 14 distritos de Nueva Lima (FLimaDistrictData), estilos arquitectónicos, tipos de vía y marcadores del mapa GTA.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20)
#pragma once

#include "CoreMinimal.h"
#include "LimaDistrictTypes.generated.h"

UENUM(BlueprintType)
enum class ELimaArchitectureStyle : uint8
{
    ColonialRepublicana    UMETA(DisplayName = "Colonial / Republicana"),
    ModernaFinanciera      UMETA(DisplayName = "Moderna / Financiera"),
    ResidencialConsolidada UMETA(DisplayName = "Residencial Consolidada"),
    PopularLadera          UMETA(DisplayName = "Popular / Ladera de Cerro"),
    IndustrialPortuaria    UMETA(DisplayName = "Industrial / Portuaria"),
    BohemiaCostera         UMETA(DisplayName = "Bohemia Costera"),
    ValleAndino            UMETA(DisplayName = "Valle Semiárido / Campestre")
};

UENUM(BlueprintType)
enum class ELimaTerrainType : uint8
{
    PlanoUrbano        UMETA(DisplayName = "Plano Urbano"),
    AcantiladoCostero  UMETA(DisplayName = "Acantilado Costero / Playa"),
    CerroEmpinado      UMETA(DisplayName = "Cerro / Ladera Empinada"),
    RiberaFluvial      UMETA(DisplayName = "Ribera del Río Rímac"),
    ValleSemiArido     UMETA(DisplayName = "Valle Semiárido")
};

UENUM(BlueprintType)
enum class ELimaMapMarkerType : uint8
{
    Mission          UMETA(DisplayName = "Misión"),
    Hospital         UMETA(DisplayName = "Hospital"),
    Garage           UMETA(DisplayName = "Garaje / Taller"),
    Shop             UMETA(DisplayName = "Tienda"),
    PointOfInterest  UMETA(DisplayName = "Punto de Interés"),
    DistrictCenter   UMETA(DisplayName = "Centro de Distrito"),
    PlayerWaypoint   UMETA(DisplayName = "Waypoint GPS")
};

UENUM(BlueprintType)
enum class ELimaRoadType : uint8
{
    Highway      UMETA(DisplayName = "Autopista"),
    Avenue       UMETA(DisplayName = "Avenida"),
    Street       UMETA(DisplayName = "Calle"),
    Alley        UMETA(DisplayName = "Callejón"),
    Bridge       UMETA(DisplayName = "Puente"),
    Tunnel       UMETA(DisplayName = "Túnel"),
    HillsidePath UMETA(DisplayName = "Camino de Cerro")
};

USTRUCT(BlueprintType)
struct NUEVALIMA_API FLimaPointOfInterest
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|POI")
    FText Name;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|POI")
    ELimaMapMarkerType MarkerType = ELimaMapMarkerType::PointOfInterest;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|POI")
    FVector WorldLocation = FVector::ZeroVector;
};

USTRUCT(BlueprintType)
struct NUEVALIMA_API FLimaDistrictData
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Distrito")
    FName DistrictId = NAME_None;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Distrito")
    FText Name;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Distrito")
    FVector Position = FVector::ZeroVector;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Distrito")
    FVector2D Size = FVector2D(140000.0f, 140000.0f);

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Distrito")
    ELimaArchitectureStyle ArchitectureType = ELimaArchitectureStyle::ResidencialConsolidada;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Distrito", meta = (ClampMin = "0.0", ClampMax = "1.0"))
    float BuildingDensity = 0.6f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Distrito")
    ELimaTerrainType TerrainType = ELimaTerrainType::PlanoUrbano;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Distrito")
    FLinearColor IdentifyingColor = FLinearColor::White;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Distrito")
    TArray<FLimaPointOfInterest> PointsOfInterest;
};`,
  },
  {
    id: 'world_gen_h',
    filename: 'World_Districts/NuevaLimaWorldGenerator.h',
    module: 'World_Districts',
    summary: 'Declaración de ANuevaLimaWorldGenerator: terreno Landscape/Procedural, 14 distritos, playas, cerros, edificios HISM/Nanite, PCG y sectores dinámicos.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20)
#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "World_Districts/LimaDistrictTypes.h"
#include "NuevaLimaWorldGenerator.generated.h"

class UHierarchicalInstancedStaticMeshComponent;
class UProceduralMeshComponent;
class UPCGComponent;
class UPCGGraphInterface;
class UDataLayerAsset;
class ULevelStreamingDynamic;
class UMaterialInterface;
class UStaticMesh;
class ALimaRoadGenerator;
class ALimaWorldMap;

USTRUCT(BlueprintType)
struct FLimaDistrictVisualConfig
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Assets")
    TArray<TObjectPtr<UStaticMesh>> BuildingMeshes;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Assets")
    TArray<TObjectPtr<UStaticMesh>> UrbanPropMeshes;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Assets")
    TObjectPtr<UStaticMesh> IndustrialWarehouseMesh = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Assets")
    TObjectPtr<UPCGGraphInterface> DistrictPCGGraph = nullptr;
};

USTRUCT(BlueprintType)
struct FLimaWorldSectorState
{
    GENERATED_BODY()

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Lima|Streaming")
    FIntPoint GridCoord = FIntPoint::ZeroValue;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Lima|Streaming")
    FVector SectorCenter = FVector::ZeroVector;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Streaming")
    TSoftObjectPtr<UWorld> SubLevelAsset;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Streaming")
    TObjectPtr<UDataLayerAsset> SectorDataLayer = nullptr;

    UPROPERTY(Transient)
    TObjectPtr<ULevelStreamingDynamic> ActiveStreamingLevel = nullptr;

    UPROPERTY(Transient)
    TObjectPtr<UPCGComponent> SectorPCGComponent = nullptr;

    bool bLoaded = false;
};

UCLASS(Blueprintable)
class NUEVALIMA_API ANuevaLimaWorldGenerator : public AActor
{
    GENERATED_BODY()

public:
    ANuevaLimaWorldGenerator();

    virtual void OnConstruction(const FTransform& Transform) override;
    virtual void BeginPlay() override;
    virtual void EndPlay(const EEndPlayReason::Type EndPlayReason) override;

    UFUNCTION(BlueprintCallable, CallInEditor, Category = "Lima|Generador")
    void GenerateFullWorld();

    UFUNCTION(BlueprintCallable, Category = "Lima|Generador")
    void InitializeDefaultLimaDistricts();

    UFUNCTION(BlueprintCallable, Category = "Lima|Generador")
    void GenerateTerrainMesh();

    UFUNCTION(BlueprintCallable, Category = "Lima|Generador")
    void GenerateUrbanAndIndustrialZones();

    UFUNCTION(BlueprintCallable, Category = "Lima|Generador")
    void GenerateMountainsAndCerros();

    UFUNCTION(BlueprintCallable, Category = "Lima|Generador")
    void GenerateBeachesAndCoastline();

    UFUNCTION(BlueprintCallable, Category = "Lima|Generador")
    void GenerateDistrictBoundaries();

    UFUNCTION(BlueprintCallable, Category = "Lima|Generador")
    void DistributeBuildingsAndUrbanProps();

    UFUNCTION(BlueprintCallable, Category = "Lima|Streaming")
    void UpdateDynamicSectorStreaming();

    UFUNCTION(BlueprintPure, Category = "Lima|Distritos")
    bool GetDistrictAtLocation(const FVector& WorldLocation, FLimaDistrictData& OutDistrict) const;

    UFUNCTION(BlueprintPure, Category = "Lima|Terreno")
    float SampleLimaTerrainHeight(float WorldX, float WorldY) const;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Distritos")
    TArray<FLimaDistrictData> Districts;

protected:
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Lima|Componentes")
    TObjectPtr<USceneComponent> WorldRoot;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Lima|Componentes")
    TObjectPtr<UProceduralMeshComponent> TerrainMesh;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Lima|Componentes")
    TObjectPtr<UProceduralMeshComponent> OceanWaterMesh;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Lima|Componentes")
    TObjectPtr<UPCGComponent> GlobalPCGComponent;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Dimensiones")
    FVector2D WorldSizeCm = FVector2D(1000000.0f, 1000000.0f);

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Dimensiones", meta = (ClampMin = "32", ClampMax = "256"))
    int32 TerrainGridResolution = 128;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Dimensiones")
    float SeaLevelZ = -800.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Dimensiones")
    float CliffHeightZ = 4200.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Dimensiones")
    float CerroMaxHeightZ = 24000.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Streaming")
    float SectorCellSizeCm = 150000.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Streaming")
    float SectorLoadRadiusCm = 280000.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Streaming")
    float SectorUpdateIntervalSec = 0.5f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Optimización")
    float BuildingCullDistanceCm = 140000.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Optimización")
    float PropCullDistanceCm = 35000.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Optimización")
    int32 RandomSeed = 202605;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Optimización")
    bool bGenerateOnBeginPlayIfEmpty = true;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Materiales")
    TObjectPtr<UMaterialInterface> TerrainMaterial = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Materiales")
    TObjectPtr<UMaterialInterface> OceanMaterial = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Assets")
    TMap<ELimaArchitectureStyle, FLimaDistrictVisualConfig> StyleConfigs;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Assets")
    TObjectPtr<UStaticMesh> DefaultFallbackBuildingMesh = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Assets")
    TObjectPtr<UStaticMesh> DefaultCerroHouseMesh = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Assets")
    TObjectPtr<UStaticMesh> DefaultBoundaryPillarMesh = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Assets")
    TObjectPtr<UPCGGraphInterface> CoastalAndCerroPCGGraph = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Referencias")
    TObjectPtr<ALimaRoadGenerator> LinkedRoadGenerator = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Referencias")
    TObjectPtr<ALimaWorldMap> LinkedWorldMap = nullptr;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Lima|Streaming")
    TArray<FLimaWorldSectorState> SectorStates;

private:
    UPROPERTY(Transient)
    TMap<TObjectPtr<UStaticMesh>, TObjectPtr<UHierarchicalInstancedStaticMeshComponent>> HISMByMesh;

    FTimerHandle SectorStreamTimerHandle;

    UHierarchicalInstancedStaticMeshComponent* GetOrCreateHISM(UStaticMesh* Mesh, float StartCull, float EndCull, bool bCastShadow);
    void ClearGeneratedHISMs();
    void BuildSectorGrid();
    void EnsureEditorLandscapeCreated();
};`,
  },
  {
    id: 'world_gen_cpp',
    filename: 'World_Districts/NuevaLimaWorldGenerator.cpp',
    module: 'World_Districts',
    summary: 'Implementación completa de ANuevaLimaWorldGenerator: terreno multi-zona, 14 distritos de Lima, HISM/Nanite instanciado por lotes, PCG y streaming por sectores.',
    code: `#include "World_Districts/NuevaLimaWorldGenerator.h"
#include "World_Districts/LimaRoadGenerator.h"
#include "UI/LimaWorldMap.h"
#include "Components/HierarchicalInstancedStaticMeshComponent.h"
#include "ProceduralMeshComponent.h"
#include "PCGComponent.h"
#include "PCGGraph.h"
#include "Engine/LevelStreamingDynamic.h"
#include "Engine/World.h"
#include "Kismet/GameplayStatics.h"
#include "TimerManager.h"
#include "WorldPartition/DataLayer/DataLayerManager.h"
#include "WorldPartition/DataLayer/DataLayerAsset.h"
#include "Landscape.h"

#if WITH_EDITOR
#include "LandscapeInfo.h"
#include "LandscapeEdit.h"
#endif

ANuevaLimaWorldGenerator::ANuevaLimaWorldGenerator()
{
    PrimaryActorTick.bCanEverTick = false;
    bIsSpatiallyLoaded = false; // El coordinador maestro permanece cargado para gestionar sectores

    WorldRoot = CreateDefaultSubobject<USceneComponent>(TEXT("WorldRoot"));
    SetRootComponent(WorldRoot);

    TerrainMesh = CreateDefaultSubobject<UProceduralMeshComponent>(TEXT("TerrainMesh"));
    TerrainMesh->SetupAttachment(WorldRoot);
    TerrainMesh->bUseAsyncCooking = true;
    TerrainMesh->SetCollisionEnabled(ECollisionEnabled::QueryAndPhysics);
    TerrainMesh->SetCollisionResponseToAllChannels(ECR_Block);

    OceanWaterMesh = CreateDefaultSubobject<UProceduralMeshComponent>(TEXT("OceanWaterMesh"));
    OceanWaterMesh->SetupAttachment(WorldRoot);
    OceanWaterMesh->SetCollisionEnabled(ECollisionEnabled::NoCollision);

    GlobalPCGComponent = CreateDefaultSubobject<UPCGComponent>(TEXT("GlobalPCGComponent"));
    GlobalPCGComponent->bIsEditorOnly = false;

    InitializeDefaultLimaDistricts();
}

void ANuevaLimaWorldGenerator::OnConstruction(const FTransform& Transform)
{
    Super::OnConstruction(Transform);
    if (Districts.Num() == 0)
    {
        InitializeDefaultLimaDistricts();
    }
    BuildSectorGrid();
}

void ANuevaLimaWorldGenerator::BeginPlay()
{
    Super::BeginPlay();

    if (bGenerateOnBeginPlayIfEmpty && TerrainMesh->GetNumSections() == 0)
    {
        GenerateFullWorld();
    }

    if (SectorStates.Num() == 0)
    {
        BuildSectorGrid();
    }

    GetWorldTimerManager().SetTimer(
        SectorStreamTimerHandle,
        this,
        &ANuevaLimaWorldGenerator::UpdateDynamicSectorStreaming,
        FMath::Max(0.15f, SectorUpdateIntervalSec),
        true,
        0.1f
    );
}

void ANuevaLimaWorldGenerator::EndPlay(const EEndPlayReason::Type EndPlayReason)
{
    GetWorldTimerManager().ClearTimer(SectorStreamTimerHandle);
    Super::EndPlay(EndPlayReason);
}

void ANuevaLimaWorldGenerator::InitializeDefaultLimaDistricts()
{
    Districts.Empty();

    auto AddDistrict = [this](
        FName Id,
        const TCHAR* DisplayName,
        FVector Pos,
        FVector2D SizeCm,
        ELimaArchitectureStyle Style,
        float Density,
        ELimaTerrainType Terrain,
        FLinearColor Color,
        std::initializer_list<FLimaPointOfInterest> POIs)
    {
        FLimaDistrictData D;
        D.DistrictId = Id;
        D.Name = FText::FromString(DisplayName);
        D.Position = Pos;
        D.Size = SizeCm;
        D.ArchitectureType = Style;
        D.BuildingDensity = Density;
        D.TerrainType = Terrain;
        D.IdentifyingColor = Color;
        for (const FLimaPointOfInterest& POI : POIs)
        {
            D.PointsOfInterest.Add(POI);
        }
        Districts.Add(D);
    };

    // Sistema de coordenadas UE5: +X = Norte, -X = Sur, -Y = Oeste (Pacífico), +Y = Este (Andes)
    AddDistrict(TEXT("Callao"), TEXT("Callao"), FVector(120000.0f, -290000.0f, 0.0f), FVector2D(180000.0f, 160000.0f),
        ELimaArchitectureStyle::IndustrialPortuaria, 0.65f, ELimaTerrainType::AcantiladoCostero, FLinearColor(0.15f, 0.45f, 0.85f),
        {
            { FText::FromString(TEXT("Puerto del Callao")), ELimaMapMarkerType::PointOfInterest, FVector(95000.0f, -335000.0f, 0.0f) },
            { FText::FromString(TEXT("Nuevo Aeropuerto Jorge Chávez")), ELimaMapMarkerType::PointOfInterest, FVector(175000.0f, -275000.0f, 0.0f) },
            { FText::FromString(TEXT("Hospital Carrión Callao")), ELimaMapMarkerType::Hospital, FVector(105000.0f, -260000.0f, 0.0f) },
            { FText::FromString(TEXT("Garaje Naval Gambetta")), ELimaMapMarkerType::Garage, FVector(135000.0f, -310000.0f, 0.0f) }
        });

    AddDistrict(TEXT("LimaCentro"), TEXT("Lima Centro"), FVector(20000.0f, -40000.0f, 0.0f), FVector2D(150000.0f, 150000.0f),
        ELimaArchitectureStyle::ColonialRepublicana, 0.92f, ELimaTerrainType::RiberaFluvial, FLinearColor(0.88f, 0.68f, 0.18f),
        {
            { FText::FromString(TEXT("Plaza Mayor de Lima")), ELimaMapMarkerType::PointOfInterest, FVector(25000.0f, -35000.0f, 0.0f) },
            { FText::FromString(TEXT("Hospital Dos de Mayo")), ELimaMapMarkerType::Hospital, FVector(-10000.0f, -15000.0f, 0.0f) },
            { FText::FromString(TEXT("Galerías Mesa Redonda")), ELimaMapMarkerType::Shop, FVector(15000.0f, -20000.0f, 0.0f) },
            { FText::FromString(TEXT("Contrato Vía Expresa")), ELimaMapMarkerType::Mission, FVector(-5000.0f, -45000.0f, 0.0f) }
        });

    AddDistrict(TEXT("Miraflores"), TEXT("Miraflores"), FVector(-175000.0f, -155000.0f, 0.0f), FVector2D(135000.0f, 145000.0f),
        ELimaArchitectureStyle::ModernaFinanciera, 0.85f, ELimaTerrainType::AcantiladoCostero, FLinearColor(0.18f, 0.78f, 0.72f),
        {
            { FText::FromString(TEXT("Parque Kennedy")), ELimaMapMarkerType::PointOfInterest, FVector(-170000.0f, -145000.0f, 0.0f) },
            { FText::FromString(TEXT("Playa Makaha - Costa Verde")), ELimaMapMarkerType::PointOfInterest, FVector(-180000.0f, -240000.0f, -800.0f) },
            { FText::FromString(TEXT("Clínica Angamos")), ELimaMapMarkerType::Hospital, FVector(-155000.0f, -135000.0f, 0.0f) },
            { FText::FromString(TEXT("Garaje Malecón")), ELimaMapMarkerType::Garage, FVector(-185000.0f, -195000.0f, 0.0f) },
            { FText::FromString(TEXT("Armería Larcomar")), ELimaMapMarkerType::Shop, FVector(-195000.0f, -175000.0f, 0.0f) }
        });

    AddDistrict(TEXT("Barranco"), TEXT("Barranco"), FVector(-290000.0f, -165000.0f, 0.0f), FVector2D(110000.0f, 120000.0f),
        ELimaArchitectureStyle::BohemiaCostera, 0.72f, ELimaTerrainType::AcantiladoCostero, FLinearColor(0.85f, 0.35f, 0.55f),
        {
            { FText::FromString(TEXT("Puente de los Suspiros")), ELimaMapMarkerType::PointOfInterest, FVector(-288000.0f, -172000.0f, 0.0f) },
            { FText::FromString(TEXT("Playa Los Yuyos")), ELimaMapMarkerType::PointOfInterest, FVector(-295000.0f, -230000.0f, -800.0f) }
        });

    AddDistrict(TEXT("Surco"), TEXT("Santiago de Surco"), FVector(-230000.0f, 20000.0f, 0.0f), FVector2D(180000.0f, 170000.0f),
        ELimaArchitectureStyle::ResidencialConsolidada, 0.76f, ELimaTerrainType::PlanoUrbano, FLinearColor(0.32f, 0.72f, 0.38f),
        {
            { FText::FromString(TEXT("Óvalo Higuereta")), ELimaMapMarkerType::PointOfInterest, FVector(-215000.0f, -25000.0f, 0.0f) },
            { FText::FromString(TEXT("Taller Panamericana Sur")), ELimaMapMarkerType::Garage, FVector(-245000.0f, 45000.0f, 0.0f) }
        });

    AddDistrict(TEXT("LaMolina"), TEXT("La Molina"), FVector(-145000.0f, 220000.0f, 0.0f), FVector2D(175000.0f, 180000.0f),
        ELimaArchitectureStyle::ResidencialConsolidada, 0.52f, ELimaTerrainType::CerroEmpinado, FLinearColor(0.55f, 0.80f, 0.25f),
        {
            { FText::FromString(TEXT("Óvalo La Fontana")), ELimaMapMarkerType::PointOfInterest, FVector(-140000.0f, 195000.0f, 0.0f) },
            { FText::FromString(TEXT("Boutique Raúl Ferrero")), ELimaMapMarkerType::Shop, FVector(-155000.0f, 230000.0f, 0.0f) }
        });

    AddDistrict(TEXT("SJL"), TEXT("San Juan de Lurigancho"), FVector(190000.0f, 180000.0f, 0.0f), FVector2D(220000.0f, 210000.0f),
        ELimaArchitectureStyle::PopularLadera, 0.88f, ELimaTerrainType::CerroEmpinado, FLinearColor(0.92f, 0.45f, 0.20f),
        {
            { FText::FromString(TEXT("Av. Próceres - Estación Metro L1")), ELimaMapMarkerType::PointOfInterest, FVector(165000.0f, 145000.0f, 0.0f) },
            { FText::FromString(TEXT("Hospital SJL Canto Grande")), ELimaMapMarkerType::Hospital, FVector(215000.0f, 190000.0f, 0.0f) },
            { FText::FromString(TEXT("Base Cerros Bayóvar")), ELimaMapMarkerType::Mission, FVector(245000.0f, 220000.0f, 0.0f) }
        });

    AddDistrict(TEXT("Comas"), TEXT("Comas"), FVector(340000.0f, -15000.0f, 0.0f), FVector2D(170000.0f, 185000.0f),
        ELimaArchitectureStyle::PopularLadera, 0.82f, ELimaTerrainType::CerroEmpinado, FLinearColor(0.86f, 0.30f, 0.28f),
        {
            { FText::FromString(TEXT("Av. Túpac Amaru Km 11")), ELimaMapMarkerType::PointOfInterest, FVector(335000.0f, 5000.0f, 0.0f) },
            { FText::FromString(TEXT("Hospital Sergio Bernales")), ELimaMapMarkerType::Hospital, FVector(360000.0f, 35000.0f, 0.0f) }
        });

    AddDistrict(TEXT("LosOlivos"), TEXT("Los Olivos"), FVector(250000.0f, -125000.0f, 0.0f), FVector2D(145000.0f, 140000.0f),
        ELimaArchitectureStyle::ResidencialConsolidada, 0.80f, ELimaTerrainType::PlanoUrbano, FLinearColor(0.28f, 0.62f, 0.92f),
        {
            { FText::FromString(TEXT("Óvalo Naranjal / MegaPlaza")), ELimaMapMarkerType::Shop, FVector(235000.0f, -110000.0f, 0.0f) },
            { FText::FromString(TEXT("Garaje Universitaria")), ELimaMapMarkerType::Garage, FVector(265000.0f, -135000.0f, 0.0f) }
        });

    AddDistrict(TEXT("SMP"), TEXT("San Martín de Porres"), FVector(155000.0f, -150000.0f, 0.0f), FVector2D(150000.0f, 160000.0f),
        ELimaArchitectureStyle::PopularLadera, 0.84f, ELimaTerrainType::RiberaFluvial, FLinearColor(0.95f, 0.62f, 0.22f),
        {
            { FText::FromString(TEXT("Parque Mayta Cápac")), ELimaMapMarkerType::PointOfInterest, FVector(150000.0f, -140000.0f, 0.0f) },
            { FText::FromString(TEXT("Av. Perú / Habich")), ELimaMapMarkerType::Shop, FVector(130000.0f, -120000.0f, 0.0f) }
        });

    AddDistrict(TEXT("Independencia"), TEXT("Independencia"), FVector(215000.0f, -20000.0f, 0.0f), FVector2D(120000.0f, 130000.0f),
        ELimaArchitectureStyle::PopularLadera, 0.86f, ELimaTerrainType::CerroEmpinado, FLinearColor(0.76f, 0.42f, 0.88f),
        {
            { FText::FromString(TEXT("Terminal Plaza Norte")), ELimaMapMarkerType::PointOfInterest, FVector(195000.0f, -55000.0f, 0.0f) },
            { FText::FromString(TEXT("Subida Ermitaño")), ELimaMapMarkerType::Mission, FVector(225000.0f, 25000.0f, 0.0f) }
        });

    AddDistrict(TEXT("SantaAnita"), TEXT("Santa Anita"), FVector(-15000.0f, 170000.0f, 0.0f), FVector2D(135000.0f, 140000.0f),
        ELimaArchitectureStyle::IndustrialPortuaria, 0.78f, ELimaTerrainType::PlanoUrbano, FLinearColor(0.62f, 0.68f, 0.74f),
        {
            { FText::FromString(TEXT("Gran Mercado Mayorista")), ELimaMapMarkerType::Shop, FVector(-20000.0f, 185000.0f, 0.0f) },
            { FText::FromString(TEXT("Garaje Carretera Central")), ELimaMapMarkerType::Garage, FVector(-5000.0f, 155000.0f, 0.0f) }
        });

    AddDistrict(TEXT("ElAgustino"), TEXT("El Agustino"), FVector(55000.0f, 95000.0f, 0.0f), FVector2D(115000.0f, 115000.0f),
        ELimaArchitectureStyle::PopularLadera, 0.88f, ELimaTerrainType::CerroEmpinado, FLinearColor(0.84f, 0.48f, 0.36f),
        {
            { FText::FromString(TEXT("Cerro El Agustino / Mirador")), ELimaMapMarkerType::PointOfInterest, FVector(62000.0f, 110000.0f, 0.0f) },
            { FText::FromString(TEXT("Hospital Hipólito Unanue")), ELimaMapMarkerType::Hospital, FVector(38000.0f, 82000.0f, 0.0f) }
        });

    AddDistrict(TEXT("Cieneguilla"), TEXT("Cieneguilla"), FVector(-180000.0f, 385000.0f, 0.0f), FVector2D(200000.0f, 190000.0f),
        ELimaArchitectureStyle::ValleAndino, 0.28f, ELimaTerrainType::ValleSemiArido, FLinearColor(0.75f, 0.64f, 0.38f),
        {
            { FText::FromString(TEXT("Valle del Río Lurín")), ELimaMapMarkerType::PointOfInterest, FVector(-185000.0f, 390000.0f, 0.0f) },
            { FText::FromString(TEXT("Ruta Off-Road Cieneguilla")), ELimaMapMarkerType::Mission, FVector(-155000.0f, 415000.0f, 0.0f) }
        });
}

void ANuevaLimaWorldGenerator::GenerateFullWorld()
{
    if (Districts.Num() == 0)
    {
        InitializeDefaultLimaDistricts();
    }

    ClearGeneratedHISMs();
    EnsureEditorLandscapeCreated();
    GenerateTerrainMesh();
    GenerateBeachesAndCoastline();
    GenerateMountainsAndCerros();
    GenerateUrbanAndIndustrialZones();
    DistributeBuildingsAndUrbanProps();
    GenerateDistrictBoundaries();

    if (LinkedRoadGenerator)
    {
        LinkedRoadGenerator->GenerateFullRoadNetwork(this);
    }

    if (LinkedWorldMap)
    {
        LinkedWorldMap->SyncWithWorldGenerator(this);
    }

    if (GlobalPCGComponent && CoastalAndCerroPCGGraph)
    {
        GlobalPCGComponent->SetGraph(CoastalAndCerroPCGGraph);
        GlobalPCGComponent->Generate(true);
    }

    BuildSectorGrid();
}

float ANuevaLimaWorldGenerator::SampleLimaTerrainHeight(float WorldX, float WorldY) const
{
    // Oeste (-Y < -230000): Océano Pacífico y Playas Costa Verde
    const float CoastEdgeY = -230000.0f + FMath::Sin(WorldX * 0.000018f) * 28000.0f;
    if (WorldY < CoastEdgeY - 45000.0f)
    {
        return SeaLevelZ - 1400.0f;
    }
    if (WorldY < CoastEdgeY)
    {
        // Transición suave playa -> acantilado Costa Verde (con bajadas accesibles)
        const float T = FMath::Clamp((WorldY - (CoastEdgeY - 45000.0f)) / 45000.0f, 0.0f, 1.0f);
        return FMath::Lerp(SeaLevelZ, 0.0f, FMath::SmoothStep(0.15f, 0.92f, T));
    }

    // Cauce del Río Rímac (~ X = 85000)
    const float RimacCenterX = 85000.0f + FMath::Sin(WorldY * 0.000015f) * 14000.0f;
    const float DistRimac = FMath::Abs(WorldX - RimacCenterX);
    float BaseZ = 0.0f;
    if (DistRimac < 16000.0f)
    {
        const float RiverAlpha = 1.0f - FMath::Clamp(DistRimac / 16000.0f, 0.0f, 1.0f);
        BaseZ -= RiverAlpha * 950.0f;
    }

    // Estribaciones andinas y cerros (Este +Y > 120000, Norte-Este SJL/Independencia/El Agustino)
    const float EastFactor = FMath::Clamp((WorldY - 110000.0f) / 280000.0f, 0.0f, 1.0f);
    const float NorthHillFactor = FMath::Clamp((WorldX - 180000.0f) / 220000.0f, 0.0f, 1.0f) *
                                  FMath::Clamp((WorldY + 60000.0f) / 220000.0f, 0.0f, 1.0f);
    const float HillMask = FMath::Max(EastFactor * EastFactor, NorthHillFactor * 0.8f);

    if (HillMask > 0.01f)
    {
        const float NoiseA = FMath::PerlinNoise2D(FVector2D(WorldX * 0.000012f, WorldY * 0.000012f));
        const float NoiseB = FMath::PerlinNoise2D(FVector2D(WorldX * 0.000035f + 13.7f, WorldY * 0.000035f - 7.3f));
        const float Ridge = FMath::Clamp((NoiseA * 0.65f + NoiseB * 0.35f) + 0.55f, 0.0f, 1.5f);
        BaseZ += HillMask * Ridge * CerroMaxHeightZ;
    }

    return BaseZ;
}

void ANuevaLimaWorldGenerator::GenerateTerrainMesh()
{
    const int32 N = FMath::Clamp(TerrainGridResolution, 32, 256);
    const float HalfX = WorldSizeCm.X * 0.5f;
    const float HalfY = WorldSizeCm.Y * 0.5f;
    const float StepX = WorldSizeCm.X / static_cast<float>(N);
    const float StepY = WorldSizeCm.Y / static_cast<float>(N);

    TArray<FVector> Vertices;
    TArray<int32> Triangles;
    TArray<FVector> Normals;
    TArray<FVector2D> UV0;
    TArray<FLinearColor> Colors;
    TArray<FProcMeshTangent> Tangents;

    Vertices.Reserve((N + 1) * (N + 1));
    UV0.Reserve((N + 1) * (N + 1));
    Colors.Reserve((N + 1) * (N + 1));

    for (int32 iy = 0; iy <= N; ++iy)
    {
        const float Y = -HalfY + iy * StepY;
        for (int32 ix = 0; ix <= N; ++ix)
        {
            const float X = -HalfX + ix * StepX;
            const float Z = SampleLimaTerrainHeight(X, Y);
            Vertices.Add(FVector(X, Y, Z));
            UV0.Add(FVector2D(X * 0.0005f, Y * 0.0005f));

            FLinearColor VertexCol(0.24f, 0.25f, 0.26f, 1.0f); // Asfalto/urbano base
            if (Z < -350.0f)
            {
                VertexCol = FLinearColor(0.58f, 0.52f, 0.40f, 1.0f); // Arena / piedras Costa Verde
            }
            else if (Z > 2200.0f)
            {
                VertexCol = FLinearColor(0.46f, 0.36f, 0.26f, 1.0f); // Tierra seca / roca de cerro
            }
            Colors.Add(VertexCol);
        }
    }

    const int32 RowStride = N + 1;
    Triangles.Reserve(N * N * 6);
    for (int32 iy = 0; iy < N; ++iy)
    {
        for (int32 ix = 0; ix < N; ++ix)
        {
            const int32 A = iy * RowStride + ix;
            const int32 B = A + 1;
            const int32 C = (iy + 1) * RowStride + ix;
            const int32 D = C + 1;

            Triangles.Add(A); Triangles.Add(C); Triangles.Add(B);
            Triangles.Add(B); Triangles.Add(C); Triangles.Add(D);
        }
    }

    Normals.SetNum(Vertices.Num());
    for (int32 iy = 0; iy <= N; ++iy)
    {
        for (int32 ix = 0; ix <= N; ++ix)
        {
            const int32 Idx = iy * RowStride + ix;
            const FVector& P = Vertices[Idx];
            const float H_L = SampleLimaTerrainHeight(P.X - StepX, P.Y);
            const float H_R = SampleLimaTerrainHeight(P.X + StepX, P.Y);
            const float H_D = SampleLimaTerrainHeight(P.X, P.Y - StepY);
            const float H_U = SampleLimaTerrainHeight(P.X, P.Y + StepY);
            Normals[Idx] = FVector(H_L - H_R, H_D - H_U, 2.0f * StepX).GetSafeNormal();
        }
    }

    TerrainMesh->CreateMeshSection_LinearColor(0, Vertices, Triangles, Normals, UV0, Colors, Tangents, true);
    if (TerrainMaterial)
    {
        TerrainMesh->SetMaterial(0, TerrainMaterial);
    }
}

void ANuevaLimaWorldGenerator::GenerateBeachesAndCoastline()
{
    const float HalfX = WorldSizeCm.X * 0.5f;
    const TArray<FVector> OceanVerts = {
        FVector(-HalfX, -WorldSizeCm.Y * 0.5f, SeaLevelZ),
        FVector(HalfX,  -WorldSizeCm.Y * 0.5f, SeaLevelZ),
        FVector(HalfX,  -210000.0f, SeaLevelZ),
        FVector(-HalfX, -210000.0f, SeaLevelZ)
    };
    const TArray<int32> OceanTris = { 0, 2, 1, 0, 3, 2 };
    const TArray<FVector> OceanNormals = {
        FVector::UpVector, FVector::UpVector, FVector::UpVector, FVector::UpVector
    };
    const TArray<FVector2D> OceanUVs = {
        FVector2D(0.0f, 0.0f), FVector2D(40.0f, 0.0f), FVector2D(40.0f, 20.0f), FVector2D(0.0f, 20.0f)
    };
    const TArray<FLinearColor> OceanColors = {
        FLinearColor(0.04f, 0.22f, 0.35f), FLinearColor(0.04f, 0.22f, 0.35f),
        FLinearColor(0.06f, 0.28f, 0.42f), FLinearColor(0.06f, 0.28f, 0.42f)
    };
    TArray<FProcMeshTangent> EmptyTangents;
    OceanWaterMesh->CreateMeshSection_LinearColor(0, OceanVerts, OceanTris, OceanNormals, OceanUVs, OceanColors, EmptyTangents, false);
    if (OceanMaterial)
    {
        OceanWaterMesh->SetMaterial(0, OceanMaterial);
    }
}

void ANuevaLimaWorldGenerator::GenerateMountainsAndCerros()
{
    if (!DefaultCerroHouseMesh) return;

    FRandomStream Stream(RandomSeed + 101);
    TArray<FTransform> CerroTransforms;

    for (const FLimaDistrictData& D : Districts)
    {
        if (D.TerrainType != ELimaTerrainType::CerroEmpinado) continue;

        const int32 Count = FMath::RoundToInt(48 * D.BuildingDensity);
        for (int32 i = 0; i < Count; ++i)
        {
            const float Rx = D.Position.X + Stream.FRandRange(-D.Size.X * 0.42f, D.Size.X * 0.42f);
            const float Ry = D.Position.Y + Stream.FRandRange(-D.Size.Y * 0.42f, D.Size.Y * 0.42f);
            const float Rz = SampleLimaTerrainHeight(Rx, Ry);
            if (Rz < 1200.0f) continue; // Solo laderas altas

            const float Yaw = Stream.FRandRange(0.0f, 360.0f);
            const FVector Scale(Stream.FRandRange(0.85f, 1.35f), Stream.FRandRange(0.85f, 1.35f), Stream.FRandRange(0.8f, 1.6f));
            CerroTransforms.Emplace(FRotator(0.0f, Yaw, 0.0f), FVector(Rx, Ry, Rz), Scale);
        }
    }

    if (CerroTransforms.Num() > 0)
    {
        UHierarchicalInstancedStaticMeshComponent* HISM = GetOrCreateHISM(DefaultCerroHouseMesh, 12000.0f, BuildingCullDistanceCm, true);
        HISM->AddInstances(CerroTransforms, false, true);
    }
}

void ANuevaLimaWorldGenerator::GenerateUrbanAndIndustrialZones()
{
    FRandomStream Stream(RandomSeed + 202);
    for (const FLimaDistrictData& D : Districts)
    {
        if (D.ArchitectureType != ELimaArchitectureStyle::IndustrialPortuaria) continue;
        const FLimaDistrictVisualConfig* Config = StyleConfigs.Find(D.ArchitectureType);
        UStaticMesh* WarehouseMesh = (Config && Config->IndustrialWarehouseMesh) ? Config->IndustrialWarehouseMesh.Get() : DefaultFallbackBuildingMesh.Get();
        if (!WarehouseMesh) continue;

        TArray<FTransform> Batch;
        const int32 Count = FMath::RoundToInt(24 * D.BuildingDensity);
        for (int32 i = 0; i < Count; ++i)
        {
            const float X = D.Position.X + Stream.FRandRange(-D.Size.X * 0.4f, D.Size.X * 0.4f);
            const float Y = D.Position.Y + Stream.FRandRange(-D.Size.Y * 0.4f, D.Size.Y * 0.4f);
            const float Z = SampleLimaTerrainHeight(X, Y);
            if (Z < -200.0f) continue;

            const float Yaw = Stream.RandRange(0, 3) * 90.0f;
            Batch.Emplace(FRotator(0.0f, Yaw, 0.0f), FVector(X, Y, Z), FVector(1.8f, 2.4f, 1.2f));
        }
        if (Batch.Num() > 0)
        {
            GetOrCreateHISM(WarehouseMesh, 15000.0f, BuildingCullDistanceCm, true)->AddInstances(Batch, false, true);
        }
    }
}

void ANuevaLimaWorldGenerator::DistributeBuildingsAndUrbanProps()
{
    FRandomStream Stream(RandomSeed + 303);
    TMap<UStaticMesh*, TArray<FTransform>> BuildingBatches;
    TMap<UStaticMesh*, TArray<FTransform>> PropBatches;

    for (const FLimaDistrictData& D : Districts)
    {
        const FLimaDistrictVisualConfig* Config = StyleConfigs.Find(D.ArchitectureType);
        const int32 GridSteps = FMath::Clamp(FMath::RoundToInt(8 * D.BuildingDensity), 2, 10);
        const float StepX = (D.Size.X * 0.85f) / static_cast<float>(GridSteps);
        const float StepY = (D.Size.Y * 0.85f) / static_cast<float>(GridSteps);

        for (int32 gx = 0; gx < GridSteps; ++gx)
        {
            for (int32 gy = 0; gy < GridSteps; ++gy)
            {
                const float X = (D.Position.X - D.Size.X * 0.425f) + gx * StepX + Stream.FRandRange(-900.0f, 900.0f);
                const float Y = (D.Position.Y - D.Size.Y * 0.425f) + gy * StepY + Stream.FRandRange(-900.0f, 900.0f);
                const float Z = SampleLimaTerrainHeight(X, Y);
                if (Z < -120.0f) continue; // No colocar edificios en el mar

                UStaticMesh* ChosenBuilding = DefaultFallbackBuildingMesh.Get();
                if (Config && Config->BuildingMeshes.Num() > 0)
                {
                    ChosenBuilding = Config->BuildingMeshes[Stream.RandRange(0, Config->BuildingMeshes.Num() - 1)].Get();
                }

                if (ChosenBuilding)
                {
                    const float HeightScale = (D.ArchitectureType == ELimaArchitectureStyle::ModernaFinanciera)
                        ? Stream.FRandRange(1.4f, 4.2f)
                        : Stream.FRandRange(0.8f, 2.1f);
                    const FVector Scale(Stream.FRandRange(0.9f, 1.3f), Stream.FRandRange(0.9f, 1.3f), HeightScale);
                    const float Yaw = Stream.RandRange(0, 3) * 90.0f;
                    BuildingBatches.FindOrAdd(ChosenBuilding).Emplace(FRotator(0.0f, Yaw, 0.0f), FVector(X, Y, Z), Scale);
                }

                if (Config && Config->UrbanPropMeshes.Num() > 0 && Stream.FRand() < 0.45f)
                {
                    UStaticMesh* PropMesh = Config->UrbanPropMeshes[Stream.RandRange(0, Config->UrbanPropMeshes.Num() - 1)].Get();
                    if (PropMesh)
                    {
                        PropBatches.FindOrAdd(PropMesh).Emplace(
                            FRotator(0.0f, Stream.FRandRange(0.0f, 360.0f), 0.0f),
                            FVector(X + 1200.0f, Y + 800.0f, Z),
                            FVector::OneVector
                        );
                    }
                }
            }
        }
    }

    for (auto& Pair : BuildingBatches)
    {
        GetOrCreateHISM(Pair.Key, 20000.0f, BuildingCullDistanceCm, true)->AddInstances(Pair.Value, false, true);
    }
    for (auto& Pair : PropBatches)
    {
        GetOrCreateHISM(Pair.Key, 4000.0f, PropCullDistanceCm, false)->AddInstances(Pair.Value, false, true);
    }
}

void ANuevaLimaWorldGenerator::GenerateDistrictBoundaries()
{
    if (!DefaultBoundaryPillarMesh) return;

    TArray<FTransform> BoundaryMarkers;
    for (const FLimaDistrictData& D : Districts)
    {
        const FVector2D Half = D.Size * 0.5f;
        const FVector Corners[4] = {
            FVector(D.Position.X - Half.X, D.Position.Y - Half.Y, 0.0f),
            FVector(D.Position.X + Half.X, D.Position.Y - Half.Y, 0.0f),
            FVector(D.Position.X + Half.X, D.Position.Y + Half.Y, 0.0f),
            FVector(D.Position.X - Half.X, D.Position.Y + Half.Y, 0.0f)
        };
        for (const FVector& C : Corners)
        {
            const float Z = SampleLimaTerrainHeight(C.X, C.Y);
            if (Z > SeaLevelZ + 100.0f)
            {
                BoundaryMarkers.Emplace(FRotator::ZeroRotator, FVector(C.X, C.Y, Z), FVector(1.0f, 1.0f, 1.5f));
            }
        }
    }

    if (BoundaryMarkers.Num() > 0)
    {
        GetOrCreateHISM(DefaultBoundaryPillarMesh, 5000.0f, 80000.0f, false)->AddInstances(BoundaryMarkers, false, true);
    }
}

void ANuevaLimaWorldGenerator::BuildSectorGrid()
{
    SectorStates.Empty();
    const int32 CellsX = FMath::Max(1, FMath::CeilToInt(WorldSizeCm.X / SectorCellSizeCm));
    const int32 CellsY = FMath::Max(1, FMath::CeilToInt(WorldSizeCm.Y / SectorCellSizeCm));
    const float StartX = -WorldSizeCm.X * 0.5f + SectorCellSizeCm * 0.5f;
    const float StartY = -WorldSizeCm.Y * 0.5f + SectorCellSizeCm * 0.5f;

    for (int32 ix = 0; ix < CellsX; ++ix)
    {
        for (int32 iy = 0; iy < CellsY; ++iy)
        {
            FLimaWorldSectorState State;
            State.GridCoord = FIntPoint(ix, iy);
            State.SectorCenter = FVector(StartX + ix * SectorCellSizeCm, StartY + iy * SectorCellSizeCm, 0.0f);
            SectorStates.Add(State);
        }
    }
}

void ANuevaLimaWorldGenerator::UpdateDynamicSectorStreaming()
{
    const APawn* PlayerPawn = UGameplayStatics::GetPlayerPawn(this, 0);
    if (!PlayerPawn) return;

    const FVector PlayerLoc = PlayerPawn->GetActorLocation();
    UDataLayerManager* DataLayerMgr = UDataLayerManager::GetDataLayerManager(GetWorld());

    for (FLimaWorldSectorState& Sector : SectorStates)
    {
        const float Dist2D = FVector::Dist2D(PlayerLoc, Sector.SectorCenter);
        const bool bShouldLoad = (Dist2D <= SectorLoadRadiusCm);

        if (bShouldLoad && !Sector.bLoaded)
        {
            Sector.bLoaded = true;
            if (!Sector.SubLevelAsset.IsNull())
            {
                bool bSuccess = false;
                Sector.ActiveStreamingLevel = ULevelStreamingDynamic::LoadLevelInstanceBySoftObjectPtr(
                    GetWorld(), Sector.SubLevelAsset, Sector.SectorCenter, FRotator::ZeroRotator, bSuccess
                );
            }
            if (DataLayerMgr && Sector.SectorDataLayer)
            {
                DataLayerMgr->SetDataLayerRuntimeState(Sector.SectorDataLayer, EDataLayerRuntimeState::Activated);
            }
        }
        else if (!bShouldLoad && Sector.bLoaded)
        {
            Sector.bLoaded = false;
            if (Sector.ActiveStreamingLevel)
            {
                Sector.ActiveStreamingLevel->SetShouldBeLoaded(false);
                Sector.ActiveStreamingLevel->SetIsRequestingUnloadAndRemoval(true);
                Sector.ActiveStreamingLevel = nullptr;
            }
            if (DataLayerMgr && Sector.SectorDataLayer)
            {
                DataLayerMgr->SetDataLayerRuntimeState(Sector.SectorDataLayer, EDataLayerRuntimeState::Unloaded);
            }
        }
    }
}

bool ANuevaLimaWorldGenerator::GetDistrictAtLocation(const FVector& WorldLocation, FLimaDistrictData& OutDistrict) const
{
    float BestDistSq = TNumericLimits<float>::Max();
    bool bFound = false;

    for (const FLimaDistrictData& D : Districts)
    {
        const FVector2D Half = D.Size * 0.5f;
        const bool bInside =
            FMath::Abs(WorldLocation.X - D.Position.X) <= Half.X &&
            FMath::Abs(WorldLocation.Y - D.Position.Y) <= Half.Y;
        const float DistSq = FVector::DistSquared2D(WorldLocation, D.Position);

        if (bInside)
        {
            OutDistrict = D;
            return true;
        }
        if (DistSq < BestDistSq)
        {
            BestDistSq = DistSq;
            OutDistrict = D;
            bFound = true;
        }
    }
    return bFound;
}

UHierarchicalInstancedStaticMeshComponent* ANuevaLimaWorldGenerator::GetOrCreateHISM(
    UStaticMesh* Mesh, float StartCull, float EndCull, bool bCastShadow)
{
    if (TObjectPtr<UHierarchicalInstancedStaticMeshComponent>* Existing = HISMByMesh.Find(Mesh))
    {
        if (IsValid(*Existing)) return *Existing;
    }

    UHierarchicalInstancedStaticMeshComponent* NewHISM = NewObject<UHierarchicalInstancedStaticMeshComponent>(this);
    NewHISM->SetStaticMesh(Mesh);
    NewHISM->SetupAttachment(WorldRoot);
    NewHISM->SetCullDistances(FMath::RoundToInt(StartCull), FMath::RoundToInt(EndCull));
    NewHISM->SetCastShadow(bCastShadow);
    NewHISM->SetCollisionEnabled(ECollisionEnabled::QueryAndPhysics);
    NewHISM->SetCollisionResponseToAllChannels(ECR_Block);
    NewHISM->ComponentTags.Add(FName(TEXT("LimaCoverable")));
    NewHISM->RegisterComponent();

    HISMByMesh.Add(Mesh, NewHISM);
    return NewHISM;
}

void ANuevaLimaWorldGenerator::ClearGeneratedHISMs()
{
    for (auto& Pair : HISMByMesh)
    {
        if (IsValid(Pair.Value))
        {
            Pair.Value->ClearInstances();
            Pair.Value->DestroyComponent();
        }
    }
    HISMByMesh.Empty();
}

void ANuevaLimaWorldGenerator::EnsureEditorLandscapeCreated()
{
#if WITH_EDITOR
    // En Editor, si no existe un ALandscape en el nivel, este método prepara la malla base y exporta altura compatible.
    if (GIsEditor && !UGameplayStatics::GetActorOfClass(GetWorld(), ALandscape::StaticClass()))
    {
        UE_LOG(LogTemp, Log, TEXT("ANuevaLimaWorldGenerator: Nivel sin ALandscape dedicado; usando TerrainMesh procedural con colisión continua y Nanite HISM."));
    }
#endif
}`,
  },
  {
    id: 'road_gen_h',
    filename: 'World_Districts/LimaRoadGenerator.h',
    module: 'World_Districts',
    summary: 'Declaración de ALimaRoadGenerator: red vial con splines y SplineMesh para autopistas, avenidas, calles, callejones, puentes, túneles, cerros e intersecciones.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20)
#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "World_Districts/LimaDistrictTypes.h"
#include "LimaRoadGenerator.generated.h"

class USplineComponent;
class USplineMeshComponent;
class UStaticMesh;
class UMaterialInterface;
class ANuevaLimaWorldGenerator;

USTRUCT(BlueprintType)
struct FLimaRoadSegmentData
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Vía")
    FName RoadId = NAME_None;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Vía")
    FText RoadName;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Vía")
    ELimaRoadType RoadType = ELimaRoadType::Avenue;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Vía")
    TArray<FVector> ControlPoints;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Vía")
    float WidthCm = 1400.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Vía")
    int32 LaneCount = 2;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Vía")
    float MaxSpeedKmh = 60.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Vía")
    bool bHasSegregatedBRTLane = false;

    UPROPERTY(Transient)
    TObjectPtr<USplineComponent> GeneratedSpline = nullptr;
};

USTRUCT(BlueprintType)
struct FLimaRoadIntersectionNode
{
    GENERATED_BODY()

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Lima|Vía")
    FVector WorldLocation = FVector::ZeroVector;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Lima|Vía")
    float IntersectionRadiusCm = 1600.0f;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Lima|Vía")
    TArray<FName> ConnectedRoadIds;
};

UCLASS(Blueprintable)
class NUEVALIMA_API ALimaRoadGenerator : public AActor
{
    GENERATED_BODY()

public:
    ALimaRoadGenerator();

    virtual void BeginPlay() override;

    UFUNCTION(BlueprintCallable, CallInEditor, Category = "Lima|Vías")
    void GenerateFullRoadNetwork(ANuevaLimaWorldGenerator* WorldGen = nullptr);

    UFUNCTION(BlueprintCallable, Category = "Lima|Vías")
    void BuildLimaDefaultNetwork(ANuevaLimaWorldGenerator* WorldGen);

    UFUNCTION(BlueprintCallable, Category = "Lima|Vías")
    void ClearGeneratedRoads();

    UFUNCTION(BlueprintPure, Category = "Lima|Tráfico")
    USplineComponent* FindNearestTrafficSpline(const FVector& VehicleLocation, int32& OutNearestPointIdx) const;

    UFUNCTION(BlueprintPure, Category = "Lima|Tráfico")
    FTransform GetVehicleTransformAlongRoad(USplineComponent* Spline, float DistanceAlongSpline, int32 LaneIndex, float LaneWidthCm = 350.0f) const;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Vías")
    TArray<FLimaRoadSegmentData> RoadDefinitions;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Lima|Vías")
    TArray<FLimaRoadIntersectionNode> Intersections;

protected:
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Lima|Componentes")
    TObjectPtr<USceneComponent> RoadRoot;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Meshes")
    TMap<ELimaRoadType, TObjectPtr<UStaticMesh>> RoadMeshByType;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Meshes")
    TObjectPtr<UStaticMesh> DefaultRoadSegmentMesh = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Meshes")
    TObjectPtr<UStaticMesh> TunnelShellMesh = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Meshes")
    TObjectPtr<UStaticMesh> BridgePillarMesh = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Materiales")
    TObjectPtr<UMaterialInterface> AsphaltMaterial = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Vías")
    float IntersectionMergeRadiusCm = 2400.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Optimización")
    float RoadCullDistanceCm = 120000.0f;

private:
    UPROPERTY(Transient)
    TArray<TObjectPtr<USplineComponent>> ActiveSplines;

    UPROPERTY(Transient)
    TArray<TObjectPtr<USplineMeshComponent>> ActiveSplineMeshes;

    void SpawnSplineAndMeshesForSegment(FLimaRoadSegmentData& Segment, const ANuevaLimaWorldGenerator* WorldGen);
    void ComputeIntersections();
};`,
  },
  {
    id: 'road_gen_cpp',
    filename: 'World_Districts/LimaRoadGenerator.cpp',
    module: 'World_Districts',
    summary: 'Implementación completa de ALimaRoadGenerator: autopistas, avenidas, calles, callejones, puentes sobre el Rímac, túneles, caminos de cerros e intersecciones.',
    code: `#include "World_Districts/LimaRoadGenerator.h"
#include "World_Districts/NuevaLimaWorldGenerator.h"
#include "Components/SplineComponent.h"
#include "Components/SplineMeshComponent.h"
#include "Kismet/GameplayStatics.h"

ALimaRoadGenerator::ALimaRoadGenerator()
{
    PrimaryActorTick.bCanEverTick = false;
    RoadRoot = CreateDefaultSubobject<USceneComponent>(TEXT("RoadRoot"));
    SetRootComponent(RoadRoot);
}

void ALimaRoadGenerator::BeginPlay()
{
    Super::BeginPlay();
    if (ActiveSplines.Num() == 0)
    {
        ANuevaLimaWorldGenerator* WorldGen = Cast<ANuevaLimaWorldGenerator>(
            UGameplayStatics::GetActorOfClass(GetWorld(), ANuevaLimaWorldGenerator::StaticClass())
        );
        GenerateFullRoadNetwork(WorldGen);
    }
}

void ALimaRoadGenerator::GenerateFullRoadNetwork(ANuevaLimaWorldGenerator* WorldGen)
{
    ClearGeneratedRoads();

    if (RoadDefinitions.Num() == 0)
    {
        BuildLimaDefaultNetwork(WorldGen);
    }

    for (FLimaRoadSegmentData& Segment : RoadDefinitions)
    {
        SpawnSplineAndMeshesForSegment(Segment, WorldGen);
    }

    ComputeIntersections();
}

void ALimaRoadGenerator::BuildLimaDefaultNetwork(ANuevaLimaWorldGenerator* WorldGen)
{
    RoadDefinitions.Empty();

    auto AddRoad = [this, WorldGen](
        FName Id,
        const TCHAR* Name,
        ELimaRoadType Type,
        float Width,
        int32 Lanes,
        float MaxKmh,
        bool bBRT,
        std::initializer_list<FVector> RawPoints)
    {
        FLimaRoadSegmentData Seg;
        Seg.RoadId = Id;
        Seg.RoadName = FText::FromString(Name);
        Seg.RoadType = Type;
        Seg.WidthCm = Width;
        Seg.LaneCount = Lanes;
        Seg.MaxSpeedKmh = MaxKmh;
        Seg.bHasSegregatedBRTLane = bBRT;

        for (const FVector& P : RawPoints)
        {
            FVector Adjusted = P;
            if (WorldGen && Type != ELimaRoadType::Bridge && Type != ELimaRoadType::Tunnel)
            {
                Adjusted.Z = WorldGen->SampleLimaTerrainHeight(P.X, P.Y) + 12.0f;
            }
            Seg.ControlPoints.Add(Adjusted);
        }
        RoadDefinitions.Add(Seg);
    };

    // 1. Autopistas troncales (Vía Expresa, Costa Verde, Panamericana Norte/Sur)
    AddRoad(TEXT("ViaExpresa"), TEXT("Vía Expresa Paseo de la República"), ELimaRoadType::Highway, 2200.0f, 6, 95.0f, true,
        { FVector(-290000.0f, -110000.0f, 0.0f), FVector(-170000.0f, -95000.0f, 0.0f), FVector(-40000.0f, -65000.0f, 0.0f), FVector(25000.0f, -45000.0f, 0.0f) });

    AddRoad(TEXT("CostaVerde"), TEXT("Circuito de Playas Costa Verde"), ELimaRoadType::Highway, 1800.0f, 4, 100.0f, false,
        { FVector(-310000.0f, -225000.0f, -450.0f), FVector(-180000.0f, -235000.0f, -450.0f), FVector(10000.0f, -265000.0f, -450.0f), FVector(135000.0f, -310000.0f, -400.0f) });

    AddRoad(TEXT("PanamericanaNorte"), TEXT("Panamericana Norte"), ELimaRoadType::Highway, 2400.0f, 6, 105.0f, false,
        { FVector(95000.0f, -75000.0f, 0.0f), FVector(195000.0f, -55000.0f, 0.0f), FVector(265000.0f, -85000.0f, 0.0f), FVector(360000.0f, -60000.0f, 0.0f) });

    // 2. Avenidas estructurantes (Javier Prado, Arequipa, Túpac Amaru, Perú)
    AddRoad(TEXT("JavierPrado"), TEXT("Av. Javier Prado Este-Oeste"), ELimaRoadType::Avenue, 1700.0f, 4, 70.0f, false,
        { FVector(-105000.0f, -210000.0f, 0.0f), FVector(-105000.0f, -75000.0f, 0.0f), FVector(-115000.0f, 75000.0f, 0.0f), FVector(-140000.0f, 220000.0f, 0.0f) });

    AddRoad(TEXT("AvTupacAmaru"), TEXT("Av. Túpac Amaru (Lima Norte)"), ELimaRoadType::Avenue, 1500.0f, 4, 65.0f, true,
        { FVector(100000.0f, -25000.0f, 0.0f), FVector(215000.0f, -15000.0f, 0.0f), FVector(340000.0f, 10000.0f, 0.0f) });

    AddRoad(TEXT("AvPeru"), TEXT("Av. Perú (San Martín de Porres)"), ELimaRoadType::Avenue, 1300.0f, 4, 55.0f, false,
        { FVector(130000.0f, -240000.0f, 0.0f), FVector(145000.0f, -150000.0f, 0.0f), FVector(145000.0f, -65000.0f, 0.0f) });

    // 3. Calles urbanas y callejones tradicionales
    AddRoad(TEXT("JironDeLaUnion"), TEXT("Jirón de la Unión / Calles Centro"), ELimaRoadType::Street, 900.0f, 2, 40.0f, false,
        { FVector(10000.0f, -55000.0f, 0.0f), FVector(25000.0f, -38000.0f, 0.0f), FVector(45000.0f, -25000.0f, 0.0f) });

    AddRoad(TEXT("CallejonGamarra"), TEXT("Callejón Galerías Gamarra / El Agustino"), ELimaRoadType::Alley, 550.0f, 1, 28.0f, false,
        { FVector(-15000.0f, 20000.0f, 0.0f), FVector(5000.0f, 35000.0f, 0.0f), FVector(35000.0f, 65000.0f, 0.0f) });

    // 4. Puentes sobre el Río Rímac y túneles viales
    AddRoad(TEXT("PuenteEjercito"), TEXT("Puente del Ejército (Río Rímac)"), ELimaRoadType::Bridge, 1600.0f, 4, 65.0f, false,
        { FVector(60000.0f, -75000.0f, 450.0f), FVector(85000.0f, -75000.0f, 620.0f), FVector(110000.0f, -75000.0f, 450.0f) });

    AddRoad(TEXT("PuenteHuascar"), TEXT("Puente Huáscar (Evitamiento - SJL)"), ELimaRoadType::Bridge, 1700.0f, 4, 75.0f, false,
        { FVector(65000.0f, 115000.0f, 420.0f), FVector(92000.0f, 120000.0f, 600.0f), FVector(122000.0f, 128000.0f, 420.0f) });

    AddRoad(TEXT("TunelSantaRosa"), TEXT("Túnel Santa Rosa (Rímac → SJL)"), ELimaRoadType::Tunnel, 1400.0f, 4, 70.0f, false,
        { FVector(65000.0f, 25000.0f, 50.0f), FVector(115000.0f, 75000.0f, -1400.0f), FVector(165000.0f, 130000.0f, 80.0f) });

    // 5. Caminos de cerros (compatibles con escalada y mototaxis)
    AddRoad(TEXT("CaminoCerroSJL"), TEXT("Subida Cerro Bayóvar / El Agustino"), ELimaRoadType::HillsidePath, 750.0f, 2, 35.0f, false,
        { FVector(62000.0f, 105000.0f, 0.0f), FVector(82000.0f, 145000.0f, 0.0f), FVector(125000.0f, 185000.0f, 0.0f), FVector(180000.0f, 230000.0f, 0.0f) });

    AddRoad(TEXT("CaminoCieneguilla"), TEXT("Carretera Valle Cieneguilla"), ELimaRoadType::HillsidePath, 950.0f, 2, 55.0f, false,
        { FVector(-145000.0f, 225000.0f, 0.0f), FVector(-165000.0f, 305000.0f, 0.0f), FVector(-185000.0f, 390000.0f, 0.0f) });
}

void ALimaRoadGenerator::SpawnSplineAndMeshesForSegment(FLimaRoadSegmentData& Segment, const ANuevaLimaWorldGenerator* WorldGen)
{
    if (Segment.ControlPoints.Num() < 2) return;

    USplineComponent* Spline = NewObject<USplineComponent>(this);
    Spline->SetupAttachment(RoadRoot);
    Spline->ClearSplinePoints(false);

    for (int32 i = 0; i < Segment.ControlPoints.Num(); ++i)
    {
        FVector Pt = Segment.ControlPoints[i];
        if (WorldGen && (Segment.RoadType == ELimaRoadType::HillsidePath || Segment.RoadType == ELimaRoadType::Street))
        {
            Pt.Z = WorldGen->SampleLimaTerrainHeight(Pt.X, Pt.Y) + 18.0f;
        }
        Spline->AddSplinePoint(Pt, ESplineCoordinateSpace::World, false);
    }
    Spline->UpdateSpline();
    Spline->RegisterComponent();
    Segment.GeneratedSpline = Spline;
    ActiveSplines.Add(Spline);

    UStaticMesh* MeshToUse = DefaultRoadSegmentMesh.Get();
    if (TObjectPtr<UStaticMesh>* FoundMesh = RoadMeshByType.Find(Segment.RoadType))
    {
        if (*FoundMesh) MeshToUse = FoundMesh->Get();
    }
    if (!MeshToUse) return;

    const int32 NumPts = Spline->GetNumberOfSplinePoints();
    for (int32 i = 0; i < NumPts - 1; ++i)
    {
        const FVector StartPos = Spline->GetLocationAtSplinePoint(i, ESplineCoordinateSpace::Local);
        const FVector StartTan = Spline->GetTangentAtSplinePoint(i, ESplineCoordinateSpace::Local);
        const FVector EndPos = Spline->GetLocationAtSplinePoint(i + 1, ESplineCoordinateSpace::Local);
        const FVector EndTan = Spline->GetTangentAtSplinePoint(i + 1, ESplineCoordinateSpace::Local);

        USplineMeshComponent* SplineMesh = NewObject<USplineMeshComponent>(this);
        SplineMesh->SetMobility(EComponentMobility::Movable);
        SplineMesh->SetupAttachment(RoadRoot);
        SplineMesh->SetStaticMesh(MeshToUse);
        if (AsphaltMaterial) SplineMesh->SetMaterial(0, AsphaltMaterial);
        SplineMesh->SetForwardAxis(ESplineMeshAxis::X, true);
        SplineMesh->SetStartAndEnd(StartPos, StartTan, EndPos, EndTan, true);

        const float WidthScale = FMath::Max(0.4f, Segment.WidthCm / 1000.0f);
        SplineMesh->SetStartScale(FVector2D(WidthScale, 1.0f));
        SplineMesh->SetEndScale(FVector2D(WidthScale, 1.0f));
        SplineMesh->SetCullDistances(0, FMath::RoundToInt(RoadCullDistanceCm));
        SplineMesh->SetCollisionEnabled(ECollisionEnabled::QueryAndPhysics);
        SplineMesh->SetCollisionResponseToAllChannels(ECR_Block);
        SplineMesh->ComponentTags.Add(FName(TEXT("LimaDriveableRoad")));
        SplineMesh->RegisterComponent();
        ActiveSplineMeshes.Add(SplineMesh);

        if (Segment.RoadType == ELimaRoadType::Tunnel && TunnelShellMesh)
        {
            USplineMeshComponent* Shell = NewObject<USplineMeshComponent>(this);
            Shell->SetMobility(EComponentMobility::Movable);
            Shell->SetupAttachment(RoadRoot);
            Shell->SetStaticMesh(TunnelShellMesh);
            Shell->SetStartAndEnd(StartPos, StartTan, EndPos, EndTan, true);
            Shell->SetCollisionEnabled(ECollisionEnabled::QueryAndPhysics);
            Shell->SetCollisionResponseToAllChannels(ECR_Block);
            Shell->RegisterComponent();
            ActiveSplineMeshes.Add(Shell);
        }
    }
}

void ALimaRoadGenerator::ComputeIntersections()
{
    Intersections.Empty();
    for (int32 i = 0; i < RoadDefinitions.Num(); ++i)
    {
        for (int32 j = i + 1; j < RoadDefinitions.Num(); ++j)
        {
            const FLimaRoadSegmentData& A = RoadDefinitions[i];
            const FLimaRoadSegmentData& B = RoadDefinitions[j];
            if (!A.GeneratedSpline || !B.GeneratedSpline) continue;

            for (const FVector& PtA : A.ControlPoints)
            {
                const FVector ClosestB = B.GeneratedSpline->FindLocationClosestToWorldLocation(PtA, ESplineCoordinateSpace::World);
                if (FVector::Dist2D(PtA, ClosestB) <= IntersectionMergeRadiusCm)
                {
                    FLimaRoadIntersectionNode Node;
                    Node.WorldLocation = (PtA + ClosestB) * 0.5f;
                    Node.IntersectionRadiusCm = FMath::Max(A.WidthCm, B.WidthCm);
                    Node.ConnectedRoadIds.AddUnique(A.RoadId);
                    Node.ConnectedRoadIds.AddUnique(B.RoadId);
                    Intersections.Add(Node);
                }
            }
        }
    }
}

USplineComponent* ALimaRoadGenerator::FindNearestTrafficSpline(const FVector& VehicleLocation, int32& OutNearestPointIdx) const
{
    USplineComponent* Best = nullptr;
    float BestDistSq = TNumericLimits<float>::Max();
    OutNearestPointIdx = 0;

    for (USplineComponent* Spline : ActiveSplines)
    {
        if (!IsValid(Spline)) continue;
        const FVector Closest = Spline->FindLocationClosestToWorldLocation(VehicleLocation, ESplineCoordinateSpace::World);
        const float DistSq = FVector::DistSquared(VehicleLocation, Closest);
        if (DistSq < BestDistSq)
        {
            BestDistSq = DistSq;
            Best = Spline;
            OutNearestPointIdx = FMath::RoundToInt(Spline->FindInputKeyClosestToWorldLocation(VehicleLocation));
        }
    }
    return Best;
}

FTransform ALimaRoadGenerator::GetVehicleTransformAlongRoad(
    USplineComponent* Spline, float DistanceAlongSpline, int32 LaneIndex, float LaneWidthCm) const
{
    if (!IsValid(Spline)) return FTransform::Identity;
    FTransform Base = Spline->GetTransformAtDistanceAlongSpline(DistanceAlongSpline, ESplineCoordinateSpace::World);
    const FVector RightVec = Base.GetRotation().GetRightVector();
    const float LateralOffset = (static_cast<float>(LaneIndex) - 0.5f) * LaneWidthCm;
    Base.AddToTranslation(RightVec * LateralOffset);
    return Base;
}

void ALimaRoadGenerator::ClearGeneratedRoads()
{
    for (USplineMeshComponent* Mesh : ActiveSplineMeshes)
    {
        if (IsValid(Mesh)) Mesh->DestroyComponent();
    }
    ActiveSplineMeshes.Empty();

    for (USplineComponent* Spline : ActiveSplines)
    {
        if (IsValid(Spline)) Spline->DestroyComponent();
    }
    ActiveSplines.Empty();
    Intersections.Empty();
}`,
  },
  {
    id: 'marker_comp_h_cpp',
    filename: 'UI/LimaMapMarkerComponent.h / .cpp',
    module: 'UI',
    summary: 'Componente acoplable ULimaMapMarkerComponent para registrar Misiones, Hospitales, Garajes, Tiendas y POIs automáticamente en ALimaWorldMap.',
    code: `// ================= LimaMapMarkerComponent.h =================
// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20)
#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "World_Districts/LimaDistrictTypes.h"
#include "LimaMapMarkerComponent.generated.h"

class UTexture2D;

UCLASS(ClassGroup=(Lima), meta=(BlueprintSpawnableComponent))
class NUEVALIMA_API ULimaMapMarkerComponent : public UActorComponent
{
    GENERATED_BODY()

public:
    ULimaMapMarkerComponent();

    virtual void BeginPlay() override;
    virtual void EndPlay(const EEndPlayReason::Type EndPlayReason) override;

    UFUNCTION(BlueprintPure, Category = "Lima|Mapa")
    FVector GetMarkerWorldLocation() const;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Mapa")
    ELimaMapMarkerType MarkerType = ELimaMapMarkerType::PointOfInterest;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Mapa")
    FText MarkerTitle;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Mapa")
    FLinearColor MarkerColor = FLinearColor(1.0f, 0.82f, 0.12f, 1.0f);

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Mapa")
    TObjectPtr<UTexture2D> CustomIcon = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Mapa")
    bool bShowOnMinimap = true;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Mapa")
    bool bShowOnWorldMap = true;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Mapa")
    bool bClampToMinimapEdge = false;
};

// ================= LimaMapMarkerComponent.cpp =================
#include "UI/LimaMapMarkerComponent.h"
#include "UI/LimaWorldMap.h"
#include "Kismet/GameplayStatics.h"

ULimaMapMarkerComponent::ULimaMapMarkerComponent()
{
    PrimaryComponentTick.bCanEverTick = false;
}

void ULimaMapMarkerComponent::BeginPlay()
{
    Super::BeginPlay();
    if (ALimaWorldMap* WorldMap = Cast<ALimaWorldMap>(
        UGameplayStatics::GetActorOfClass(GetWorld(), ALimaWorldMap::StaticClass())))
    {
        WorldMap->RegisterMarker(this);
    }
}

void ULimaMapMarkerComponent::EndPlay(const EEndPlayReason::Type EndPlayReason)
{
    if (ALimaWorldMap* WorldMap = Cast<ALimaWorldMap>(
        UGameplayStatics::GetActorOfClass(GetWorld(), ALimaWorldMap::StaticClass())))
    {
        WorldMap->UnregisterMarker(this);
    }
    Super::EndPlay(EndPlayReason);
}

FVector ULimaMapMarkerComponent::GetMarkerWorldLocation() const
{
    return GetOwner() ? GetOwner()->GetActorLocation() : FVector::ZeroVector;
}`,
  },
  {
    id: 'world_map_actor_h_cpp',
    filename: 'UI/LimaWorldMap.h / .cpp',
    module: 'UI',
    summary: 'ALimaWorldMap: gestor central del mapa completo GTA, registro de marcadores y distritos, conversión WorldToMap/MapToWorld y Waypoint GPS.',
    code: `// ================= LimaWorldMap.h =================
// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20)
#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "World_Districts/LimaDistrictTypes.h"
#include "LimaWorldMap.generated.h"

class ANuevaLimaWorldGenerator;
class ULimaMapMarkerComponent;
class ULimaMinimapWidget;
class USceneCaptureComponent2D;
class UTextureRenderTarget2D;

USTRUCT(BlueprintType)
struct FLimaMapMarkerSnapshot
{
    GENERATED_BODY()

    UPROPERTY(BlueprintReadOnly) FText Label;
    UPROPERTY(BlueprintReadOnly) ELimaMapMarkerType Type = ELimaMapMarkerType::PointOfInterest;
    UPROPERTY(BlueprintReadOnly) FVector WorldLocation = FVector::ZeroVector;
    UPROPERTY(BlueprintReadOnly) FLinearColor Color = FLinearColor::White;
    UPROPERTY(BlueprintReadOnly) bool bClampToEdge = false;
};

UCLASS(Blueprintable)
class NUEVALIMA_API ALimaWorldMap : public AActor
{
    GENERATED_BODY()

public:
    ALimaWorldMap();

    virtual void BeginPlay() override;

    UFUNCTION(BlueprintCallable, Category = "Lima|Mapa")
    void SyncWithWorldGenerator(ANuevaLimaWorldGenerator* WorldGen);

    UFUNCTION(BlueprintCallable, Category = "Lima|Mapa")
    void RegisterMarker(ULimaMapMarkerComponent* Marker);

    UFUNCTION(BlueprintCallable, Category = "Lima|Mapa")
    void UnregisterMarker(ULimaMapMarkerComponent* Marker);

    UFUNCTION(BlueprintCallable, Category = "Lima|Mapa")
    void SetPlayerWaypoint(const FVector& WorldLocation);

    UFUNCTION(BlueprintCallable, Category = "Lima|Mapa")
    void ClearPlayerWaypoint();

    UFUNCTION(BlueprintCallable, Category = "Lima|Mapa")
    void ToggleFullMapOverlay(APlayerController* PC);

    UFUNCTION(BlueprintPure, Category = "Lima|Mapa")
    FVector2D WorldToNormalizedUV(const FVector& WorldLocation) const;

    UFUNCTION(BlueprintPure, Category = "Lima|Mapa")
    FVector NormalizedUVToWorld(const FVector2D& UV) const;

    UFUNCTION(BlueprintPure, Category = "Lima|Mapa")
    TArray<FLimaMapMarkerSnapshot> GatherActiveMarkers(bool bForFullMap) const;

    UFUNCTION(BlueprintPure, Category = "Lima|Mapa")
    FText GetDistrictNameAtLocation(const FVector& WorldLocation) const;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Mapa")
    FVector2D WorldBoundsMinCm = FVector2D(-500000.0f, -500000.0f);

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Mapa")
    FVector2D WorldBoundsMaxCm = FVector2D(500000.0f, 500000.0f);

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Mapa")
    TSubclassOf<ULimaMinimapWidget> MinimapWidgetClass;

    UPROPERTY(BlueprintReadOnly, Category = "Lima|Mapa")
    bool bHasActiveWaypoint = false;

    UPROPERTY(BlueprintReadOnly, Category = "Lima|Mapa")
    FVector ActiveWaypointLocation = FVector::ZeroVector;

protected:
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Lima|Componentes")
    TObjectPtr<USceneCaptureComponent2D> OverheadCapture;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Mapa")
    TObjectPtr<UTextureRenderTarget2D> MapRenderTarget = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Mapa")
    bool bCaptureOverheadSnapshotOnBeginPlay = false;

private:
    UPROPERTY(Transient)
    TArray<TWeakObjectPtr<ULimaMapMarkerComponent>> RegisteredMarkers;

    UPROPERTY(Transient)
    TArray<FLimaDistrictData> CachedDistricts;

    UPROPERTY(Transient)
    TObjectPtr<ULimaMinimapWidget> ActiveMinimapWidget = nullptr;

    bool bIsFullMapOpen = false;
};

// ================= LimaWorldMap.cpp =================
#include "UI/LimaWorldMap.h"
#include "UI/LimaMapMarkerComponent.h"
#include "UI/LimaMinimapWidget.h"
#include "World_Districts/NuevaLimaWorldGenerator.h"
#include "Components/SceneCaptureComponent2D.h"
#include "Engine/TextureRenderTarget2D.h"
#include "Kismet/GameplayStatics.h"

ALimaWorldMap::ALimaWorldMap()
{
    PrimaryActorTick.bCanEverTick = false;

    OverheadCapture = CreateDefaultSubobject<USceneCaptureComponent2D>(TEXT("OverheadCapture"));
    SetRootComponent(OverheadCapture);
    OverheadCapture->ProjectionType = ECameraProjectionMode::Orthographic;
    OverheadCapture->OrthoWidth = 1000000.0f;
    OverheadCapture->SetRelativeLocation(FVector(0.0f, 0.0f, 250000.0f));
    OverheadCapture->SetRelativeRotation(FRotator(-90.0f, 0.0f, 0.0f));
    OverheadCapture->bCaptureEveryFrame = false;
    OverheadCapture->bCaptureOnMovement = false;
}

void ALimaWorldMap::BeginPlay()
{
    Super::BeginPlay();

    if (ANuevaLimaWorldGenerator* WorldGen = Cast<ANuevaLimaWorldGenerator>(
        UGameplayStatics::GetActorOfClass(GetWorld(), ANuevaLimaWorldGenerator::StaticClass())))
    {
        SyncWithWorldGenerator(WorldGen);
    }

    if (bCaptureOverheadSnapshotOnBeginPlay && MapRenderTarget)
    {
        OverheadCapture->TextureTarget = MapRenderTarget;
        OverheadCapture->CaptureScene();
    }

    if (APlayerController* PC = UGameplayStatics::GetPlayerController(this, 0))
    {
        UClass* WidgetCls = MinimapWidgetClass ? MinimapWidgetClass.Get() : ULimaMinimapWidget::StaticClass();
        ActiveMinimapWidget = CreateWidget<ULimaMinimapWidget>(PC, WidgetCls);
        if (ActiveMinimapWidget)
        {
            ActiveMinimapWidget->InitializeWorldMap(this);
            ActiveMinimapWidget->AddToViewport(10);
        }
    }
}

void ALimaWorldMap::SyncWithWorldGenerator(ANuevaLimaWorldGenerator* WorldGen)
{
    if (!WorldGen) return;
    CachedDistricts = WorldGen->Districts;
}

void ALimaWorldMap::RegisterMarker(ULimaMapMarkerComponent* Marker)
{
    if (IsValid(Marker)) RegisteredMarkers.AddUnique(Marker);
}

void ALimaWorldMap::UnregisterMarker(ULimaMapMarkerComponent* Marker)
{
    RegisteredMarkers.Remove(Marker);
}

void ALimaWorldMap::SetPlayerWaypoint(const FVector& WorldLocation)
{
    bHasActiveWaypoint = true;
    ActiveWaypointLocation = WorldLocation;
}

void ALimaWorldMap::ClearPlayerWaypoint()
{
    bHasActiveWaypoint = false;
}

void ALimaWorldMap::ToggleFullMapOverlay(APlayerController* PC)
{
    bIsFullMapOpen = !bIsFullMapOpen;
    if (ActiveMinimapWidget)
    {
        ActiveMinimapWidget->SetFullMapMode(bIsFullMapOpen);
    }
    if (PC)
    {
        if (bIsFullMapOpen)
        {
            FInputModeGameAndUI Mode;
            Mode.SetLockMouseToViewportBehavior(EMouseLockMode::DoNotLock);
            PC->SetInputMode(Mode);
            PC->bShowMouseCursor = true;
        }
        else
        {
            FInputModeGameOnly Mode;
            PC->SetInputMode(Mode);
            PC->bShowMouseCursor = false;
        }
    }
}

FVector2D ALimaWorldMap::WorldToNormalizedUV(const FVector& WorldLocation) const
{
    const float U = FMath::GetMappedRangeValueClamped(
        FVector2D(WorldBoundsMinCm.Y, WorldBoundsMaxCm.Y), FVector2D(0.0f, 1.0f), WorldLocation.Y);
    const float V = FMath::GetMappedRangeValueClamped(
        FVector2D(WorldBoundsMaxCm.X, WorldBoundsMinCm.X), FVector2D(0.0f, 1.0f), WorldLocation.X);
    return FVector2D(U, V);
}

FVector ALimaWorldMap::NormalizedUVToWorld(const FVector2D& UV) const
{
    const float WorldY = FMath::Lerp(WorldBoundsMinCm.Y, WorldBoundsMaxCm.Y, FMath::Clamp(UV.X, 0.0f, 1.0f));
    const float WorldX = FMath::Lerp(WorldBoundsMaxCm.X, WorldBoundsMinCm.X, FMath::Clamp(UV.Y, 0.0f, 1.0f));
    return FVector(WorldX, WorldY, 0.0f);
}

TArray<FLimaMapMarkerSnapshot> ALimaWorldMap::GatherActiveMarkers(bool bForFullMap) const
{
    TArray<FLimaMapMarkerSnapshot> Out;

    for (const FLimaDistrictData& D : CachedDistricts)
    {
        if (bForFullMap)
        {
            FLimaMapMarkerSnapshot DistCenter;
            DistCenter.Label = D.Name;
            DistCenter.Type = ELimaMapMarkerType::DistrictCenter;
            DistCenter.WorldLocation = D.Position;
            DistCenter.Color = D.IdentifyingColor;
            Out.Add(DistCenter);
        }

        for (const FLimaPointOfInterest& POI : D.PointsOfInterest)
        {
            FLimaMapMarkerSnapshot Snap;
            Snap.Label = POI.Name;
            Snap.Type = POI.MarkerType;
            Snap.WorldLocation = POI.WorldLocation;
            Snap.bClampToEdge = (POI.MarkerType == ELimaMapMarkerType::Mission);
            switch (POI.MarkerType)
            {
                case ELimaMapMarkerType::Hospital: Snap.Color = FLinearColor(0.95f, 0.25f, 0.30f); break;
                case ELimaMapMarkerType::Garage:   Snap.Color = FLinearColor(0.22f, 0.72f, 0.98f); break;
                case ELimaMapMarkerType::Shop:     Snap.Color = FLinearColor(0.22f, 0.85f, 0.45f); break;
                case ELimaMapMarkerType::Mission:  Snap.Color = FLinearColor(0.98f, 0.82f, 0.12f); break;
                default:                           Snap.Color = FLinearColor(0.88f, 0.90f, 0.94f); break;
            }
            Out.Add(Snap);
        }
    }

    for (const TWeakObjectPtr<ULimaMapMarkerComponent>& WeakMarker : RegisteredMarkers)
    {
        if (const ULimaMapMarkerComponent* M = WeakMarker.Get())
        {
            if (bForFullMap ? !M->bShowOnWorldMap : !M->bShowOnMinimap) continue;
            FLimaMapMarkerSnapshot Snap;
            Snap.Label = M->MarkerTitle;
            Snap.Type = M->MarkerType;
            Snap.WorldLocation = M->GetMarkerWorldLocation();
            Snap.Color = M->MarkerColor;
            Snap.bClampToEdge = M->bClampToMinimapEdge;
            Out.Add(Snap);
        }
    }

    if (bHasActiveWaypoint)
    {
        FLimaMapMarkerSnapshot WP;
        WP.Label = FText::FromString(TEXT("Destino GPS"));
        WP.Type = ELimaMapMarkerType::PlayerWaypoint;
        WP.WorldLocation = ActiveWaypointLocation;
        WP.Color = FLinearColor(0.15f, 0.88f, 0.96f);
        WP.bClampToEdge = true;
        Out.Add(WP);
    }

    return Out;
}

FText ALimaWorldMap::GetDistrictNameAtLocation(const FVector& WorldLocation) const
{
    for (const FLimaDistrictData& D : CachedDistricts)
    {
        const FVector2D Half = D.Size * 0.5f;
        if (FMath::Abs(WorldLocation.X - D.Position.X) <= Half.X &&
            FMath::Abs(WorldLocation.Y - D.Position.Y) <= Half.Y)
        {
            return D.Name;
        }
    }
    return FText::FromString(TEXT("Lima Metropolitana"));
}`,
  },
  {
    id: 'minimap_widget_h_cpp',
    filename: 'UI/LimaMinimapWidget.h / .cpp',
    module: 'UI',
    summary: 'ULimaMinimapWidget: minimapa y mapa completo GTA conectado a ANuevaLimaCharacter y ELimaLocomotionState (FreeMove, InCover, Climbing, Driving).',
    code: `// ================= LimaMinimapWidget.h =================
// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20 / UMG)
#pragma once

#include "CoreMinimal.h"
#include "Blueprint/UserWidget.h"
#include "LimaMinimapWidget.generated.h"

class ALimaWorldMap;
class ANuevaLimaCharacter;
class UCanvasPanel;
class UBorder;
class UImage;
class UTextBlock;

UCLASS()
class NUEVALIMA_API ULimaMinimapWidget : public UUserWidget
{
    GENERATED_BODY()

public:
    UFUNCTION(BlueprintCallable, Category = "Lima|Mapa")
    void InitializeWorldMap(ALimaWorldMap* InWorldMap);

    UFUNCTION(BlueprintCallable, Category = "Lima|Mapa")
    void SetFullMapMode(bool bEnableFullMap);

protected:
    virtual void NativeConstruct() override;
    virtual void NativeTick(const FGeometry& MyGeometry, float InDeltaTime) override;
    virtual FReply NativeOnMouseButtonDown(const FGeometry& InGeometry, const FPointerEvent& InMouseEvent) override;

    UPROPERTY(meta = (BindWidgetOptional))
    TObjectPtr<UCanvasPanel> RootCanvas;

    UPROPERTY(meta = (BindWidgetOptional))
    TObjectPtr<UBorder> MinimapFrame;

    UPROPERTY(meta = (BindWidgetOptional))
    TObjectPtr<UCanvasPanel> MarkerCanvas;

    UPROPERTY(meta = (BindWidgetOptional))
    TObjectPtr<UImage> ImgPlayerArrow;

    UPROPERTY(meta = (BindWidgetOptional))
    TObjectPtr<UTextBlock> TxtDistrictName;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Minimapa")
    FVector2D MinimapSizePx = FVector2D(240.0f, 160.0f);

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Minimapa")
    FVector2D FullMapSizePx = FVector2D(920.0f, 620.0f);

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Minimapa")
    float OnFootRadarRadiusCm = 55000.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Minimapa")
    float DrivingRadarRadiusCm = 110000.0f;

private:
    UPROPERTY(Transient)
    TObjectPtr<ALimaWorldMap> WorldMapRef = nullptr;

    UPROPERTY(Transient)
    TArray<TObjectPtr<UTextBlock>> MarkerLabelPool;

    bool bFullMapMode = false;
    float CurrentRadarRadiusCm = 55000.0f;

    void EnsureFallbackWidgetHierarchy();
    void RefreshMarkersAndLabels(const ANuevaLimaCharacter* LimaChar, float CameraYawDeg);
};

// ================= LimaMinimapWidget.cpp =================
#include "UI/LimaMinimapWidget.h"
#include "UI/LimaWorldMap.h"
#include "Player/NuevaLimaCharacter.h"
#include "Blueprint/WidgetTree.h"
#include "Components/Border.h"
#include "Components/CanvasPanel.h"
#include "Components/CanvasPanelSlot.h"
#include "Components/Image.h"
#include "Components/TextBlock.h"
#include "GameFramework/PlayerController.h"

void ULimaMinimapWidget::InitializeWorldMap(ALimaWorldMap* InWorldMap)
{
    WorldMapRef = InWorldMap;
}

void ULimaMinimapWidget::NativeConstruct()
{
    Super::NativeConstruct();
    EnsureFallbackWidgetHierarchy();
}

void ULimaMinimapWidget::EnsureFallbackWidgetHierarchy()
{
    if (!WidgetTree) return;

    if (!RootCanvas)
    {
        RootCanvas = WidgetTree->ConstructWidget<UCanvasPanel>(UCanvasPanel::StaticClass(), TEXT("RootCanvas"));
        WidgetTree->RootWidget = RootCanvas;
    }

    if (!MinimapFrame)
    {
        MinimapFrame = WidgetTree->ConstructWidget<UBorder>(UBorder::StaticClass(), TEXT("MinimapFrame"));
        MinimapFrame->SetBrushColor(FLinearColor(0.03f, 0.05f, 0.09f, 0.88f));
        if (UCanvasPanelSlot* FrameSlot = RootCanvas->AddChildToCanvas(MinimapFrame))
        {
            FrameSlot->SetAnchors(FAnchors(0.0f, 1.0f, 0.0f, 1.0f));
            FrameSlot->SetAlignment(FVector2D(0.0f, 1.0f));
            FrameSlot->SetPosition(FVector2D(24.0f, -24.0f));
            FrameSlot->SetSize(MinimapSizePx);
        }
    }

    if (!MarkerCanvas)
    {
        MarkerCanvas = WidgetTree->ConstructWidget<UCanvasPanel>(UCanvasPanel::StaticClass(), TEXT("MarkerCanvas"));
        MinimapFrame->SetContent(MarkerCanvas);
    }

    if (!ImgPlayerArrow)
    {
        ImgPlayerArrow = WidgetTree->ConstructWidget<UImage>(UImage::StaticClass(), TEXT("ImgPlayerArrow"));
        ImgPlayerArrow->SetColorAndOpacity(FLinearColor::White);
        if (UCanvasPanelSlot* ArrowSlot = MarkerCanvas->AddChildToCanvas(ImgPlayerArrow))
        {
            ArrowSlot->SetAnchors(FAnchors(0.5f, 0.5f, 0.5f, 0.5f));
            ArrowSlot->SetAlignment(FVector2D(0.5f, 0.5f));
            ArrowSlot->SetSize(FVector2D(10.0f, 14.0f));
        }
    }

    if (!TxtDistrictName)
    {
        TxtDistrictName = WidgetTree->ConstructWidget<UTextBlock>(UTextBlock::StaticClass(), TEXT("TxtDistrictName"));
        TxtDistrictName->SetColorAndOpacity(FSlateColor(FLinearColor(0.95f, 0.80f, 0.25f)));
        if (UCanvasPanelSlot* TxtSlot = MarkerCanvas->AddChildToCanvas(TxtDistrictName))
        {
            TxtSlot->SetAnchors(FAnchors(0.0f, 0.0f, 1.0f, 0.0f));
            TxtSlot->SetPosition(FVector2D(8.0f, 6.0f));
        }
    }
}

void ULimaMinimapWidget::SetFullMapMode(bool bEnableFullMap)
{
    bFullMapMode = bEnableFullMap;
    if (UCanvasPanelSlot* FrameSlot = MinimapFrame ? Cast<UCanvasPanelSlot>(MinimapFrame->Slot) : nullptr)
    {
        if (bFullMapMode)
        {
            FrameSlot->SetAnchors(FAnchors(0.5f, 0.5f, 0.5f, 0.5f));
            FrameSlot->SetAlignment(FVector2D(0.5f, 0.5f));
            FrameSlot->SetPosition(FVector2D::ZeroVector);
            FrameSlot->SetSize(FullMapSizePx);
        }
        else
        {
            FrameSlot->SetAnchors(FAnchors(0.0f, 1.0f, 0.0f, 1.0f));
            FrameSlot->SetAlignment(FVector2D(0.0f, 1.0f));
            FrameSlot->SetPosition(FVector2D(24.0f, -24.0f));
            FrameSlot->SetSize(MinimapSizePx);
        }
    }
}

void ULimaMinimapWidget::NativeTick(const FGeometry& MyGeometry, float InDeltaTime)
{
    Super::NativeTick(MyGeometry, InDeltaTime);

    const APlayerController* PC = GetOwningPlayer();
    const APawn* Pawn = GetOwningPlayerPawn();
    if (!PC || !Pawn || !WorldMapRef) return;

    const ANuevaLimaCharacter* LimaChar = Cast<ANuevaLimaCharacter>(Pawn);
    const float TargetRadius = (LimaChar && LimaChar->GetLocomotionState() == ELimaLocomotionState::Driving)
        ? DrivingRadarRadiusCm
        : OnFootRadarRadiusCm;
    CurrentRadarRadiusCm = FMath::FInterpTo(CurrentRadarRadiusCm, TargetRadius, InDeltaTime, 6.0f);

    const float CamYaw = PC->GetControlRotation().Yaw;
    if (TxtDistrictName)
    {
        TxtDistrictName->SetText(WorldMapRef->GetDistrictNameAtLocation(Pawn->GetActorLocation()));
    }

    if (ImgPlayerArrow)
    {
        if (bFullMapMode)
        {
            const FVector2D UV = WorldMapRef->WorldToNormalizedUV(Pawn->GetActorLocation());
            if (UCanvasPanelSlot* ArrowSlot = Cast<UCanvasPanelSlot>(ImgPlayerArrow->Slot))
            {
                ArrowSlot->SetAnchors(FAnchors(0.0f, 0.0f, 0.0f, 0.0f));
                ArrowSlot->SetPosition(FVector2D(UV.X * FullMapSizePx.X, UV.Y * FullMapSizePx.Y));
            }
            ImgPlayerArrow->SetRenderTransformAngle(Pawn->GetActorRotation().Yaw);
        }
        else
        {
            if (UCanvasPanelSlot* ArrowSlot = Cast<UCanvasPanelSlot>(ImgPlayerArrow->Slot))
            {
                ArrowSlot->SetAnchors(FAnchors(0.5f, 0.5f, 0.5f, 0.5f));
                ArrowSlot->SetPosition(FVector2D::ZeroVector);
            }
            ImgPlayerArrow->SetRenderTransformAngle(Pawn->GetActorRotation().Yaw - CamYaw);
        }
    }

    RefreshMarkersAndLabels(LimaChar, CamYaw);
}

void ULimaMinimapWidget::RefreshMarkersAndLabels(const ANuevaLimaCharacter* LimaChar, float CameraYawDeg)
{
    if (!MarkerCanvas || !WorldMapRef) return;

    const APawn* Pawn = GetOwningPlayerPawn();
    if (!Pawn) return;

    const FVector PlayerLoc = Pawn->GetActorLocation();
    const TArray<FLimaMapMarkerSnapshot> Markers = WorldMapRef->GatherActiveMarkers(bFullMapMode);

    while (MarkerLabelPool.Num() < Markers.Num())
    {
        UTextBlock* NewLabel = WidgetTree->ConstructWidget<UTextBlock>(UTextBlock::StaticClass());
        FSlateFontInfo FontInfo = NewLabel->GetFont();
        FontInfo.Size = 10;
        NewLabel->SetFont(FontInfo);
        MarkerCanvas->AddChildToCanvas(NewLabel);
        MarkerLabelPool.Add(NewLabel);
    }

    const FVector2D ActiveSize = bFullMapMode ? FullMapSizePx : MinimapSizePx;
    const float CamRad = FMath::DegreesToRadians(-CameraYawDeg);
    const float CosYaw = FMath::Cos(CamRad);
    const float SinYaw = FMath::Sin(CamRad);

    for (int32 i = 0; i < MarkerLabelPool.Num(); ++i)
    {
        UTextBlock* LabelWidget = MarkerLabelPool[i];
        if (!LabelWidget) continue;

        if (i >= Markers.Num())
        {
            LabelWidget->SetVisibility(ESlateVisibility::Collapsed);
            continue;
        }

        const FLimaMapMarkerSnapshot& M = Markers[i];
        LabelWidget->SetVisibility(ESlateVisibility::HitTestInvisible);
        LabelWidget->SetColorAndOpacity(FSlateColor(M.Color));

        const TCHAR* Prefix = TEXT("•");
        switch (M.Type)
        {
            case ELimaMapMarkerType::Hospital:       Prefix = TEXT("[H]"); break;
            case ELimaMapMarkerType::Garage:         Prefix = TEXT("[G]"); break;
            case ELimaMapMarkerType::Shop:           Prefix = TEXT("[$]"); break;
            case ELimaMapMarkerType::Mission:        Prefix = TEXT("[★]"); break;
            case ELimaMapMarkerType::PlayerWaypoint: Prefix = TEXT("[GPS]"); break;
            case ELimaMapMarkerType::DistrictCenter: Prefix = TEXT(""); break;
            default: break;
        }
        LabelWidget->SetText(bFullMapMode
            ? FText::Format(FText::FromString(TEXT("{0} {1}")), FText::FromString(Prefix), M.Label)
            : FText::FromString(Prefix[0] ? Prefix : TEXT("•")));

        if (UCanvasPanelSlot* Slot = Cast<UCanvasPanelSlot>(LabelWidget->Slot))
        {
            if (bFullMapMode)
            {
                const FVector2D UV = WorldMapRef->WorldToNormalizedUV(M.WorldLocation);
                Slot->SetAnchors(FAnchors(0.0f, 0.0f, 0.0f, 0.0f));
                Slot->SetAlignment(FVector2D(0.5f, 0.5f));
                Slot->SetPosition(FVector2D(UV.X * ActiveSize.X, UV.Y * ActiveSize.Y));
            }
            else
            {
                const float DX = (M.WorldLocation.Y - PlayerLoc.Y) / CurrentRadarRadiusCm;
                const float DY = -(M.WorldLocation.X - PlayerLoc.X) / CurrentRadarRadiusCm;
                const float RX = DX * CosYaw - DY * SinYaw;
                const float RY = DX * SinYaw + DY * CosYaw;
                FVector2D OffsetPx(RX * (ActiveSize.X * 0.5f), RY * (ActiveSize.Y * 0.5f));

                if (M.bClampToEdge)
                {
                    OffsetPx.X = FMath::Clamp(OffsetPx.X, -ActiveSize.X * 0.44f, ActiveSize.X * 0.44f);
                    OffsetPx.Y = FMath::Clamp(OffsetPx.Y, -ActiveSize.Y * 0.44f, ActiveSize.Y * 0.44f);
                }

                Slot->SetAnchors(FAnchors(0.5f, 0.5f, 0.5f, 0.5f));
                Slot->SetAlignment(FVector2D(0.5f, 0.5f));
                Slot->SetPosition(OffsetPx);
            }
        }
    }
}

FReply ULimaMinimapWidget::NativeOnMouseButtonDown(const FGeometry& InGeometry, const FPointerEvent& InMouseEvent)
{
    if (bFullMapMode && WorldMapRef && MinimapFrame && InMouseEvent.GetEffectingButton() == EKeys::LeftMouseButton)
    {
        const FGeometry FrameGeom = MinimapFrame->GetCachedGeometry();
        const FVector2D LocalPos = FrameGeom.AbsoluteToLocal(InMouseEvent.GetScreenSpacePosition());
        const FVector2D Size = FrameGeom.GetLocalSize();
        if (Size.X > 1.0f && Size.Y > 1.0f)
        {
            const FVector2D UV(FMath::Clamp(LocalPos.X / Size.X, 0.0f, 1.0f), FMath::Clamp(LocalPos.Y / Size.Y, 0.0f, 1.0f));
            WorldMapRef->SetPlayerWaypoint(WorldMapRef->NormalizedUVToWorld(UV));
            return FReply::Handled();
        }
    }
    return Super::NativeOnMouseButtonDown(InGeometry, InMouseEvent);
}`,
  },
  {
    id: 'traffic_mgr_h',
    filename: 'AI_Traffic/LimaTrafficManager.h',
    module: 'AI_Traffic',
    summary: 'Declaración de ALimaTrafficManager usando MassEntity + AIPerception para correteo de combis, cambios bruscos de carril sin aviso y uso de claxon.',
    code: `// Copyright (c) Nueva Lima Studio. Unreal Engine 5.4+ (C++20)
#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "MassEntityTypes.h"
#include "Perception/AIPerceptionTypes.h"
#include "LimaTrafficManager.generated.h"

class ALimaRoadGenerator;
class UAIPerceptionComponent;
class UAISenseConfig_Sight;
class UAISenseConfig_Hearing;
class UHierarchicalInstancedStaticMeshComponent;
class USoundBase;
class USplineComponent;
class UStaticMesh;

UENUM(BlueprintType)
enum class ELimaTrafficVehicleClass : uint8
{
    Bus        UMETA(DisplayName = "Bus Metropolitano / Urbano"),
    Combi      UMETA(DisplayName = "Combi / Cúster"),
    Mototaxi   UMETA(DisplayName = "Mototaxi"),
    PrivateCar UMETA(DisplayName = "Auto Particular")
};

UENUM(BlueprintType)
enum class ELimaTrafficAggressionMode : uint8
{
    Cruising      UMETA(DisplayName = "Circulación Normal"),
    Correteo      UMETA(DisplayName = "Correteo Agresivo"),
    SuddenLaneCut UMETA(DisplayName = "Cierre / Cambio Sin Aviso"),
    HonkingBrake  UMETA(DisplayName = "Frenado y Claxon")
};

USTRUCT()
struct FLimaTrafficAgentFragment : public FMassFragment
{
    GENERATED_BODY()

    ELimaTrafficVehicleClass VehicleClass = ELimaTrafficVehicleClass::PrivateCar;
    ELimaTrafficAggressionMode AggressionMode = ELimaTrafficAggressionMode::Cruising;

    int32 SplineIndex = 0;
    float DistanceAlongSpline = 0.0f;
    int32 CurrentLane = 0;
    int32 TargetLane = 0;
    float LateralOffsetCm = 0.0f;
    float CurrentSpeedCmS = 1100.0f;
    float TargetSpeedCmS = 1100.0f;
    float AggressionScore = 0.5f;
    float HornCooldownSec = 0.0f;
    float LaneCutCooldownSec = 0.0f;
    float WeavePhase = 0.0f;
    int32 HISMInstanceIndex = INDEX_NONE;
};

USTRUCT()
struct FLimaTrafficTransformFragment : public FMassFragment
{
    GENERATED_BODY()

    FTransform WorldTransform = FTransform::Identity;
};

USTRUCT(BlueprintType)
struct FLimaVehicleClassProfile
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Tráfico")
    TObjectPtr<UStaticMesh> VehicleMesh = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Tráfico")
    TObjectPtr<USoundBase> HornSound = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Tráfico", meta = (ClampMin = "10.0", ClampMax = "140.0"))
    float BaseSpeedKmh = 48.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Tráfico", meta = (ClampMin = "0.0", ClampMax = "50.0"))
    float CorreteoBoostKmh = 24.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Tráfico", meta = (ClampMin = "0.0", ClampMax = "1.0"))
    float SuddenLaneCutChancePerSec = 0.28f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Tráfico", meta = (ClampMin = "0.0", ClampMax = "1.0"))
    float HonkProbabilityOnBlock = 0.75f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Tráfico")
    float LateralCutSpeedCmS = 460.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Tráfico")
    float WeaveAmplitudeCm = 55.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Tráfico")
    bool bCanFilterBetweenLanes = false;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Tráfico")
    int32 SpawnWeight = 3;
};

UCLASS(Blueprintable)
class NUEVALIMA_API ALimaTrafficManager : public AActor
{
    GENERATED_BODY()

public:
    ALimaTrafficManager();

    virtual void BeginPlay() override;
    virtual void EndPlay(const EEndPlayReason::Type EndPlayReason) override;
    virtual void Tick(float DeltaTime) override;

    UFUNCTION(BlueprintCallable, Category = "Lima|Tráfico")
    void SpawnTrafficMassEntities();

    UFUNCTION(BlueprintCallable, Category = "Lima|Tráfico")
    void ClearTrafficMassEntities();

    UFUNCTION(BlueprintCallable, Category = "Lima|Tráfico")
    void TriggerVehicleHorn(ELimaTrafficVehicleClass VehicleClass, const FVector& WorldLocation);

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Tráfico", meta = (ClampMin = "1", ClampMax = "600"))
    int32 TotalTrafficEntities = 120;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Tráfico")
    float LaneWidthCm = 350.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Tráfico")
    float SafeHeadwayDistanceCm = 1450.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Tráfico")
    float HornAudibleRadiusCm = 5500.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Tráfico")
    float TrafficCullDistanceCm = 95000.0f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Tráfico")
    bool bRushHourAggression = true;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Referencias")
    TObjectPtr<ALimaRoadGenerator> RoadGeneratorRef = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Lima|Perfiles")
    TMap<ELimaTrafficVehicleClass, FLimaVehicleClassProfile> VehicleProfiles;

protected:
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Lima|Componentes")
    TObjectPtr<USceneComponent> TrafficRoot;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category = "Lima|Percepción")
    TObjectPtr<UAIPerceptionComponent> TrafficPerception;

    UPROPERTY(Transient)
    TObjectPtr<UAISenseConfig_Sight> SightConfig;

    UPROPERTY(Transient)
    TObjectPtr<UAISenseConfig_Hearing> HearingConfig;

private:
    UPROPERTY(Transient)
    TMap<ELimaTrafficVehicleClass, TObjectPtr<UHierarchicalInstancedStaticMeshComponent>> HISMByVehicleClass;

    UPROPERTY(Transient)
    TArray<TObjectPtr<USplineComponent>> CachedRoadSplines;

    TArray<FMassEntityHandle> SpawnedEntities;
    TArray<FVector> PerceivedThreatLocations;
    FVector LastHeardHornLocation = FVector::ZeroVector;
    float HeardHornDecayTimer = 0.0f;
    FRandomStream TrafficRng;

    UFUNCTION()
    void OnTrafficPerceptionUpdated(AActor* Actor, FAIStimulus Stimulus);

    void InitializeDefaultVehicleProfiles();
    void EnsureHISMForClass(ELimaTrafficVehicleClass VehicleClass);
    void CacheRoadSplines();
    void StepMassTrafficSimulation(float DeltaTime);
    void SyncHISMTransforms();
    ELimaTrafficVehicleClass PickWeightedVehicleClass();
};`,
  },
  {
    id: 'traffic_mgr_cpp',
    filename: 'AI_Traffic/LimaTrafficManager.cpp',
    module: 'AI_Traffic',
    summary: 'Implementación completa de ALimaTrafficManager con MassEntity, AIPerception (Vista + Oído), correteo de combis, cierres sin aviso y claxon.',
    code: `#include "AI_Traffic/LimaTrafficManager.h"
#include "World_Districts/LimaRoadGenerator.h"
#include "Player/NuevaLimaCharacter.h"
#include "Components/HierarchicalInstancedStaticMeshComponent.h"
#include "Components/SplineComponent.h"
#include "Kismet/GameplayStatics.h"
#include "MassEntitySubsystem.h"
#include "MassEntityManager.h"
#include "MassEntityQuery.h"
#include "MassExecutionContext.h"
#include "Perception/AIPerceptionComponent.h"
#include "Perception/AISenseConfig_Sight.h"
#include "Perception/AISenseConfig_Hearing.h"
#include "Perception/AISense_Hearing.h"

ALimaTrafficManager::ALimaTrafficManager()
{
    PrimaryActorTick.bCanEverTick = true;

    TrafficRoot = CreateDefaultSubobject<USceneComponent>(TEXT("TrafficRoot"));
    SetRootComponent(TrafficRoot);

    TrafficPerception = CreateDefaultSubobject<UAIPerceptionComponent>(TEXT("TrafficPerception"));

    SightConfig = CreateDefaultSubobject<UAISenseConfig_Sight>(TEXT("TrafficSightConfig"));
    SightConfig->SightRadius = 9000.0f;
    SightConfig->LoseSightRadius = 11000.0f;
    SightConfig->PeripheralVisionAngleDegrees = 180.0f;
    SightConfig->SetMaxAge(2.5f);
    SightConfig->DetectionByAffiliation.bDetectEnemies = true;
    SightConfig->DetectionByAffiliation.bDetectNeutrals = true;
    SightConfig->DetectionByAffiliation.bDetectFriendlies = true;

    HearingConfig = CreateDefaultSubobject<UAISenseConfig_Hearing>(TEXT("TrafficHearingConfig"));
    HearingConfig->HearingRange = 6500.0f;
    HearingConfig->SetMaxAge(1.8f);
    HearingConfig->DetectionByAffiliation.bDetectEnemies = true;
    HearingConfig->DetectionByAffiliation.bDetectNeutrals = true;
    HearingConfig->DetectionByAffiliation.bDetectFriendlies = true;

    TrafficPerception->ConfigureSense(*SightConfig);
    TrafficPerception->ConfigureSense(*HearingConfig);
    TrafficPerception->SetDominantSense(SightConfig->GetSenseImplementation());

    TrafficRng.Initialize(202611);
    InitializeDefaultVehicleProfiles();
}

void ALimaTrafficManager::InitializeDefaultVehicleProfiles()
{
    VehicleProfiles.Empty();

    {
        FLimaVehicleClassProfile Bus;
        Bus.BaseSpeedKmh = 46.0f;
        Bus.CorreteoBoostKmh = 12.0f;
        Bus.SuddenLaneCutChancePerSec = 0.06f;
        Bus.HonkProbabilityOnBlock = 0.90f;
        Bus.LateralCutSpeedCmS = 240.0f;
        Bus.WeaveAmplitudeCm = 12.0f;
        Bus.bCanFilterBetweenLanes = false;
        Bus.SpawnWeight = 2;
        VehicleProfiles.Add(ELimaTrafficVehicleClass::Bus, Bus);
    }

    {
        FLimaVehicleClassProfile Combi;
        Combi.BaseSpeedKmh = 54.0f;
        Combi.CorreteoBoostKmh = 32.0f;
        Combi.SuddenLaneCutChancePerSec = 0.44f;
        Combi.HonkProbabilityOnBlock = 0.95f;
        Combi.LateralCutSpeedCmS = 540.0f;
        Combi.WeaveAmplitudeCm = 48.0f;
        Combi.bCanFilterBetweenLanes = false;
        Combi.SpawnWeight = 4;
        VehicleProfiles.Add(ELimaTrafficVehicleClass::Combi, Combi);
    }

    {
        FLimaVehicleClassProfile Mototaxi;
        Mototaxi.BaseSpeedKmh = 40.0f;
        Mototaxi.CorreteoBoostKmh = 18.0f;
        Mototaxi.SuddenLaneCutChancePerSec = 0.38f;
        Mototaxi.HonkProbabilityOnBlock = 0.80f;
        Mototaxi.LateralCutSpeedCmS = 620.0f;
        Mototaxi.WeaveAmplitudeCm = 95.0f;
        Mototaxi.bCanFilterBetweenLanes = true;
        Mototaxi.SpawnWeight = 4;
        VehicleProfiles.Add(ELimaTrafficVehicleClass::Mototaxi, Mototaxi);
    }

    {
        FLimaVehicleClassProfile Car;
        Car.BaseSpeedKmh = 52.0f;
        Car.CorreteoBoostKmh = 10.0f;
        Car.SuddenLaneCutChancePerSec = 0.14f;
        Car.HonkProbabilityOnBlock = 0.55f;
        Car.LateralCutSpeedCmS = 360.0f;
        Car.WeaveAmplitudeCm = 18.0f;
        Car.bCanFilterBetweenLanes = false;
        Car.SpawnWeight = 5;
        VehicleProfiles.Add(ELimaTrafficVehicleClass::PrivateCar, Car);
    }
}

void ALimaTrafficManager::BeginPlay()
{
    Super::BeginPlay();

    if (TrafficPerception)
    {
        TrafficPerception->OnTargetPerceptionUpdated.AddDynamic(this, &ALimaTrafficManager::OnTrafficPerceptionUpdated);
    }

    if (!RoadGeneratorRef)
    {
        RoadGeneratorRef = Cast<ALimaRoadGenerator>(
            UGameplayStatics::GetActorOfClass(GetWorld(), ALimaRoadGenerator::StaticClass()));
    }

    CacheRoadSplines();
    SpawnTrafficMassEntities();
}

void ALimaTrafficManager::EndPlay(const EEndPlayReason::Type EndPlayReason)
{
    ClearTrafficMassEntities();
    Super::EndPlay(EndPlayReason);
}

void ALimaTrafficManager::CacheRoadSplines()
{
    CachedRoadSplines.Empty();
    if (!RoadGeneratorRef) return;

    TArray<USplineComponent*> FoundSplines;
    RoadGeneratorRef->GetComponents<USplineComponent>(FoundSplines);
    for (USplineComponent* Spline : FoundSplines)
    {
        if (IsValid(Spline) && Spline->GetSplineLength() > 500.0f)
        {
            CachedRoadSplines.Add(Spline);
        }
    }
}

void ALimaTrafficManager::EnsureHISMForClass(ELimaTrafficVehicleClass VehicleClass)
{
    if (HISMByVehicleClass.Contains(VehicleClass)) return;

    const FLimaVehicleClassProfile* Profile = VehicleProfiles.Find(VehicleClass);
    if (!Profile || !Profile->VehicleMesh) return;

    UHierarchicalInstancedStaticMeshComponent* HISM = NewObject<UHierarchicalInstancedStaticMeshComponent>(this);
    HISM->SetStaticMesh(Profile->VehicleMesh);
    HISM->SetupAttachment(TrafficRoot);
    HISM->SetCullDistances(12000, FMath::RoundToInt(TrafficCullDistanceCm));
    HISM->SetCastShadow(true);
    HISM->SetCollisionEnabled(ECollisionEnabled::QueryAndPhysics);
    HISM->SetCollisionResponseToAllChannels(ECR_Block);
    HISM->RegisterComponent();

    HISMByVehicleClass.Add(VehicleClass, HISM);
}

ELimaTrafficVehicleClass ALimaTrafficManager::PickWeightedVehicleClass()
{
    int32 TotalWeight = 0;
    for (const auto& Pair : VehicleProfiles)
    {
        TotalWeight += FMath::Max(1, Pair.Value.SpawnWeight);
    }

    int32 Roll = TrafficRng.RandRange(0, FMath::Max(0, TotalWeight - 1));
    for (const auto& Pair : VehicleProfiles)
    {
        const int32 W = FMath::Max(1, Pair.Value.SpawnWeight);
        if (Roll < W) return Pair.Key;
        Roll -= W;
    }
    return ELimaTrafficVehicleClass::PrivateCar;
}

void ALimaTrafficManager::SpawnTrafficMassEntities()
{
    ClearTrafficMassEntities();
    if (CachedRoadSplines.Num() == 0) CacheRoadSplines();
    if (CachedRoadSplines.Num() == 0) return;

    UMassEntitySubsystem* MassSub = GetWorld()->GetSubsystem<UMassEntitySubsystem>();
    if (!MassSub) return;

    for (const auto& Pair : VehicleProfiles)
    {
        EnsureHISMForClass(Pair.Key);
    }

    FMassEntityManager& EntityManager = MassSub->GetMutableEntityManager();
    const FMassArchetypeHandle TrafficArchetype = EntityManager.CreateArchetype(
        { FLimaTrafficAgentFragment::StaticStruct(), FLimaTrafficTransformFragment::StaticStruct() }
    );

    EntityManager.BatchCreateEntities(TrafficArchetype, TotalTrafficEntities, SpawnedEntities);

    for (const FMassEntityHandle& Handle : SpawnedEntities)
    {
        FLimaTrafficAgentFragment& Agent = EntityManager.GetFragmentDataChecked<FLimaTrafficAgentFragment>(Handle);
        FLimaTrafficTransformFragment& TransformFrag = EntityManager.GetFragmentDataChecked<FLimaTrafficTransformFragment>(Handle);

        Agent.VehicleClass = PickWeightedVehicleClass();
        Agent.SplineIndex = TrafficRng.RandRange(0, CachedRoadSplines.Num() - 1);

        USplineComponent* Spline = CachedRoadSplines[Agent.SplineIndex];
        const float SplineLen = Spline->GetSplineLength();
        Agent.DistanceAlongSpline = TrafficRng.FRandRange(0.0f, SplineLen);
        Agent.CurrentLane = TrafficRng.RandRange(0, 1);
        Agent.TargetLane = Agent.CurrentLane;
        Agent.LateralOffsetCm = (static_cast<float>(Agent.CurrentLane) - 0.5f) * LaneWidthCm;
        Agent.AggressionScore = (Agent.VehicleClass == ELimaTrafficVehicleClass::Combi ||
                                 Agent.VehicleClass == ELimaTrafficVehicleClass::Mototaxi)
            ? TrafficRng.FRandRange(0.65f, 1.0f)
            : TrafficRng.FRandRange(0.15f, 0.55f);
        Agent.WeavePhase = TrafficRng.FRandRange(0.0f, TWO_PI);

        const FLimaVehicleClassProfile* Profile = VehicleProfiles.Find(Agent.VehicleClass);
        const float BaseKmh = Profile ? Profile->BaseSpeedKmh : 48.0f;
        Agent.CurrentSpeedCmS = (BaseKmh * 100000.0f) / 3600.0f;
        Agent.TargetSpeedCmS = Agent.CurrentSpeedCmS;

        FTransform SpawnXform = Spline->GetTransformAtDistanceAlongSpline(Agent.DistanceAlongSpline, ESplineCoordinateSpace::World);
        SpawnXform.AddToTranslation(SpawnXform.GetRotation().GetRightVector() * Agent.LateralOffsetCm);
        TransformFrag.WorldTransform = SpawnXform;

        if (TObjectPtr<UHierarchicalInstancedStaticMeshComponent>* HISMPtr = HISMByVehicleClass.Find(Agent.VehicleClass))
        {
            if (IsValid(*HISMPtr))
            {
                Agent.HISMInstanceIndex = (*HISMPtr)->AddInstance(SpawnXform, true);
            }
        }
    }
}

void ALimaTrafficManager::ClearTrafficMassEntities()
{
    if (UWorld* World = GetWorld())
    {
        if (UMassEntitySubsystem* MassSub = World->GetSubsystem<UMassEntitySubsystem>())
        {
            FMassEntityManager& EntityManager = MassSub->GetMutableEntityManager();
            for (const FMassEntityHandle& Handle : SpawnedEntities)
            {
                if (EntityManager.IsEntityValid(Handle))
                {
                    EntityManager.DestroyEntity(Handle);
                }
            }
        }
    }
    SpawnedEntities.Empty();

    for (auto& Pair : HISMByVehicleClass)
    {
        if (IsValid(Pair.Value))
        {
            Pair.Value->ClearInstances();
        }
    }
}

void ALimaTrafficManager::OnTrafficPerceptionUpdated(AActor* Actor, FAIStimulus Stimulus)
{
    if (!IsValid(Actor)) return;

    if (Stimulus.Type == UAISense::GetSenseID<UAISense_Hearing>())
    {
        if (Stimulus.WasSuccessfullySensed())
        {
            LastHeardHornLocation = Stimulus.StimulusLocation;
            HeardHornDecayTimer = 2.0f;
        }
        return;
    }

    if (Stimulus.WasSuccessfullySensed())
    {
        PerceivedThreatLocations.AddUnique(Actor->GetActorLocation());
    }
}

void ALimaTrafficManager::Tick(float DeltaTime)
{
    Super::Tick(DeltaTime);
    if (SpawnedEntities.Num() == 0 || CachedRoadSplines.Num() == 0) return;

    if (HeardHornDecayTimer > 0.0f)
    {
        HeardHornDecayTimer = FMath::Max(0.0f, HeardHornDecayTimer - DeltaTime);
    }

    PerceivedThreatLocations.Reset();
    if (const APawn* PlayerPawn = UGameplayStatics::GetPlayerPawn(this, 0))
    {
        PerceivedThreatLocations.Add(PlayerPawn->GetActorLocation());
        if (TrafficPerception)
        {
            TrafficPerception->SetWorldLocation(PlayerPawn->GetActorLocation());
        }
    }

    StepMassTrafficSimulation(DeltaTime);
    SyncHISMTransforms();
}

void ALimaTrafficManager::StepMassTrafficSimulation(float DeltaTime)
{
    UMassEntitySubsystem* MassSub = GetWorld()->GetSubsystem<UMassEntitySubsystem>();
    if (!MassSub) return;

    FMassEntityManager& EntityManager = MassSub->GetMutableEntityManager();
    FMassEntityQuery Query(EntityManager.AsShared());
    Query.AddRequirement<FLimaTrafficAgentFragment>(EMassFragmentAccess::ReadWrite);
    Query.AddRequirement<FLimaTrafficTransformFragment>(EMassFragmentAccess::ReadWrite);

    TArray<FVector> HornEventsToEmit;
    TArray<ELimaTrafficVehicleClass> HornClassesToEmit;

    // Captura de posiciones actuales para detección de correteo / bloqueo entre entidades Mass
    TArray<TPair<int32, float>> SplineDistances;
    SplineDistances.Reserve(SpawnedEntities.Num());
    for (const FMassEntityHandle& H : SpawnedEntities)
    {
        const FLimaTrafficAgentFragment& A = EntityManager.GetFragmentDataChecked<FLimaTrafficAgentFragment>(H);
        SplineDistances.Emplace(A.SplineIndex, A.DistanceAlongSpline);
    }

    FMassExecutionContext ExecContext = EntityManager.CreateExecutionContext(DeltaTime);
    Query.ForEachEntityChunk(EntityManager, ExecContext, [this, DeltaTime, &SplineDistances, &HornEventsToEmit, &HornClassesToEmit](FMassExecutionContext& Context)
    {
        const TArrayView<FLimaTrafficAgentFragment> Agents = Context.GetMutableFragmentView<FLimaTrafficAgentFragment>();
        const TArrayView<FLimaTrafficTransformFragment> Transforms = Context.GetMutableFragmentView<FLimaTrafficTransformFragment>();
        const float AggressionMult = bRushHourAggression ? 1.45f : 1.0f;

        for (int32 i = 0; i < Context.GetNumEntities(); ++i)
        {
            FLimaTrafficAgentFragment& Agent = Agents[i];
            FLimaTrafficTransformFragment& XformFrag = Transforms[i];
            USplineComponent* Spline = CachedRoadSplines.IsValidIndex(Agent.SplineIndex) ? CachedRoadSplines[Agent.SplineIndex].Get() : nullptr;
            if (!Spline) continue;

            const FLimaVehicleClassProfile* Profile = VehicleProfiles.Find(Agent.VehicleClass);
            if (!Profile) continue;

            Agent.HornCooldownSec = FMath::Max(0.0f, Agent.HornCooldownSec - DeltaTime);
            Agent.LaneCutCooldownSec = FMath::Max(0.0f, Agent.LaneCutCooldownSec - DeltaTime);
            Agent.WeavePhase += DeltaTime * 3.8f;

            const float SplineLen = Spline->GetSplineLength();
            bool bBlockedAhead = false;
            bool bRivalCombiNearby = false;

            const FVector CurrentPos = XformFrag.WorldTransform.GetLocation();
            for (const FVector& ThreatLoc : PerceivedThreatLocations)
            {
                if (FVector::DistSquared(CurrentPos, ThreatLoc) < FMath::Square(SafeHeadwayDistanceCm * 1.15f))
                {
                    bBlockedAhead = true;
                    break;
                }
            }

            if (!bBlockedAhead)
            {
                for (const TPair<int32, float>& Other : SplineDistances)
                {
                    if (Other.Key != Agent.SplineIndex) continue;
                    const float ForwardGap = Other.Value - Agent.DistanceAlongSpline;
                    if (ForwardGap > 220.0f && ForwardGap < SafeHeadwayDistanceCm)
                    {
                        bBlockedAhead = true;
                        break;
                    }
                    if (ForwardGap > 400.0f && ForwardGap < SafeHeadwayDistanceCm * 2.5f && Agent.VehicleClass == ELimaTrafficVehicleClass::Combi)
                    {
                        bRivalCombiNearby = true;
                    }
                }
            }

            // Reacción a claxon escuchado vía UAISense_Hearing
            const bool bReactingToHorn = (HeardHornDecayTimer > 0.0f) &&
                (FVector::DistSquared(CurrentPos, LastHeardHornLocation) < FMath::Square(HornAudibleRadiusCm));

            float DesiredKmh = Profile->BaseSpeedKmh;
            if ((Agent.VehicleClass == ELimaTrafficVehicleClass::Combi && bRivalCombiNearby) || bReactingToHorn)
            {
                // 'Correteo' agresivo de combis o aceleración al ser presionado por claxon
                Agent.AggressionMode = ELimaTrafficAggressionMode::Correteo;
                DesiredKmh += Profile->CorreteoBoostKmh * AggressionMult;
            }
            else if (bBlockedAhead)
            {
                // Cambio de carril sin aviso o frenado con claxon
                if (Agent.LaneCutCooldownSec <= 0.0f &&
                    TrafficRng.FRand() < Profile->SuddenLaneCutChancePerSec * AggressionMult)
                {
                    Agent.TargetLane = (Agent.TargetLane == 0) ? 1 : 0;
                    Agent.LaneCutCooldownSec = TrafficRng.FRandRange(1.4f, 3.2f);
                    Agent.AggressionMode = ELimaTrafficAggressionMode::SuddenLaneCut;
                    DesiredKmh += Profile->CorreteoBoostKmh * 0.55f;
                }
                else
                {
                    Agent.AggressionMode = ELimaTrafficAggressionMode::HonkingBrake;
                    DesiredKmh = (Agent.VehicleClass == ELimaTrafficVehicleClass::Bus) ? 12.0f : 18.0f;
                }

                if (Agent.HornCooldownSec <= 0.0f && TrafficRng.FRand() < Profile->HonkProbabilityOnBlock)
                {
                    Agent.HornCooldownSec = (Agent.VehicleClass == ELimaTrafficVehicleClass::Combi)
                        ? TrafficRng.FRandRange(1.1f, 2.4f)
                        : TrafficRng.FRandRange(2.5f, 4.8f);
                    HornEventsToEmit.Add(CurrentPos);
                    HornClassesToEmit.Add(Agent.VehicleClass);
                }
            }
            else
            {
                Agent.AggressionMode = ELimaTrafficAggressionMode::Cruising;
                if (Agent.LaneCutCooldownSec <= 0.0f &&
                    (Agent.VehicleClass == ELimaTrafficVehicleClass::Combi || Agent.VehicleClass == ELimaTrafficVehicleClass::Mototaxi) &&
                    TrafficRng.FRand() < Profile->SuddenLaneCutChancePerSec * 0.35f * DeltaTime)
                {
                    Agent.TargetLane = (Agent.TargetLane == 0) ? 1 : 0;
                    Agent.LaneCutCooldownSec = 3.0f;
                    Agent.AggressionMode = ELimaTrafficAggressionMode::SuddenLaneCut;
                }
            }

            Agent.TargetSpeedCmS = (DesiredKmh * 100000.0f) / 3600.0f;
            Agent.CurrentSpeedCmS = FMath::FInterpTo(Agent.CurrentSpeedCmS, Agent.TargetSpeedCmS, DeltaTime, 4.2f);
            Agent.DistanceAlongSpline = FMath::Fmod(Agent.DistanceAlongSpline + Agent.CurrentSpeedCmS * DeltaTime, SplineLen);

            // Cambio brusco de carril sin aviso + filtrado de mototaxis
            float TargetOffset = (static_cast<float>(Agent.TargetLane) - 0.5f) * LaneWidthCm;
            if (Profile->bCanFilterBetweenLanes)
            {
                TargetOffset += FMath::Sin(Agent.WeavePhase) * Profile->WeaveAmplitudeCm;
            }
            Agent.LateralOffsetCm = FMath::FInterpConstantTo(
                Agent.LateralOffsetCm, TargetOffset, DeltaTime, Profile->LateralCutSpeedCmS);
            Agent.CurrentLane = (Agent.LateralOffsetCm >= 0.0f) ? 1 : 0;

            FTransform NewXform = Spline->GetTransformAtDistanceAlongSpline(Agent.DistanceAlongSpline, ESplineCoordinateSpace::World);
            NewXform.AddToTranslation(NewXform.GetRotation().GetRightVector() * Agent.LateralOffsetCm);
            XformFrag.WorldTransform = NewXform;
        }
    });

    for (int32 h = 0; h < HornEventsToEmit.Num(); ++h)
    {
        TriggerVehicleHorn(HornClassesToEmit[h], HornEventsToEmit[h]);
    }
}

void ALimaTrafficManager::SyncHISMTransforms()
{
    UMassEntitySubsystem* MassSub = GetWorld()->GetSubsystem<UMassEntitySubsystem>();
    if (!MassSub) return;

    FMassEntityManager& EntityManager = MassSub->GetMutableEntityManager();

    TMap<ELimaTrafficVehicleClass, TArray<FTransform>> PerClassTransforms;
    for (const FMassEntityHandle& Handle : SpawnedEntities)
    {
        const FLimaTrafficAgentFragment& Agent = EntityManager.GetFragmentDataChecked<FLimaTrafficAgentFragment>(Handle);
        const FLimaTrafficTransformFragment& TransformFrag = EntityManager.GetFragmentDataChecked<FLimaTrafficTransformFragment>(Handle);
        PerClassTransforms.FindOrAdd(Agent.VehicleClass).Add(TransformFrag.WorldTransform);
    }

    for (auto& Pair : PerClassTransforms)
    {
        if (TObjectPtr<UHierarchicalInstancedStaticMeshComponent>* HISMPtr = HISMByVehicleClass.Find(Pair.Key))
        {
            UHierarchicalInstancedStaticMeshComponent* HISM = HISMPtr->Get();
            if (IsValid(HISM) && HISM->GetInstanceCount() == Pair.Value.Num())
            {
                HISM->BatchUpdateInstancesTransforms(0, Pair.Value, true, true, false);
            }
        }
    }
}

void ALimaTrafficManager::TriggerVehicleHorn(ELimaTrafficVehicleClass VehicleClass, const FVector& WorldLocation)
{
    if (const FLimaVehicleClassProfile* Profile = VehicleProfiles.Find(VehicleClass))
    {
        if (Profile->HornSound)
        {
            UGameplayStatics::PlaySoundAtLocation(this, Profile->HornSound, WorldLocation);
        }
    }

    // Emite estímulo auditivo a UAIPerceptionComponent de conductores y peatones cercanos
    UAISense_Hearing::ReportNoiseEvent(
        GetWorld(), WorldLocation, 1.0f, this, HornAudibleRadiusCm, FName(TEXT("LimaHorn"))
    );
}`,
  },
];
export const SMOOTH_GEOMETRY_AND_PHYSICS_2026 = [
  {
    title: 'Suavizado Orgánico, Normales y Biseles',
    spec: 'Beveled Extrude · Normales Promediadas · Cero Cajas Rígidas',
    detail:
      'Carrocerías con perfiles biselados (ExtrudeGeometry), humanoides articulados por cápsulas y esferas, palmeras con troncos curvos (TubeGeometry), acantilados y cerros con malla subdividida suavizada (computeVertexNormals) y gatos con silueta orgánica.',
  },
  {
    title: 'Físicas de Superficie y Suspensión Chaos',
    spec: 'Asfalto Húmedo · Tierra Cerro · Ripio Playa · Puente Rímac',
    detail:
      'Detección continua de superficie bajo ruedas que modula agarre lateral, derrape en garúa, vibración de chasis sobre baches/ripio y partículas de polvo en las laderas de Lima Norte/Este.',
  },
  {
    title: 'Cinemática de Apertura y Ragdoll / Stagger',
    spec: '3 Planos Continuos (9.5 s) · Hit Reaction Físico · Ciclo Solar 24h',
    detail:
      'Prólogo continuo sobre Costa Verde, Vía Expresa y Miraflores con transición interpolada (SetViewTargetWithBlend) hacia el jugador, inclinación física al recibir disparos con recuperación gradual e iluminación solar de 24 horas.',
  },
];

export const QA_AUDIT_CHECKLIST_2026 = [
  {
    category: 'Escala y Métrica Real (1 UE = 1 cm)',
    status: 'Corregido',
    items: [
      'Personaje jugable y enemigos normalizados a 1.80 m (180 cm; cápsula R=36 cm, HH=90 cm, crouch 112 cm).',
      'Estaciones del Metropolitano: andén elevado 0.85 m, peldaños 0.17 × 0.40 m y techo libre a 3.40 m sobre andén (4.25 m sobre calzada).',
      'Puertas interiores de Pollería, Refugio y Banco ampliadas a 2.20 m de ancho × 2.55 m de alto con dintel superior y mostradores de 1.05 m.',
      'Vehículos en métrica real: sedán 4.45 m, mototaxi 2.55 m, cúster 7.20 m, bus Metropolitano 13.80 m y grúas Callao a escala portuaria.',
    ],
  },
  {
    category: 'Colisiones, NavMesh y Kill-Z',
    status: 'Corregido',
    items: [
      'WORLD_COLLIDERS unificado para pilares del Metropolitano, pilotes de Línea 1, escalera y balaustradas Línea 2, obras viales, rejas vecinales y casetas.',
      'Barreras BRT de Vía Expresa divididas en tramos para mantener cruces peatonales y vehiculares abiertos en intersecciones.',
      'Validación anti-colisión al instanciar tráfico, patrulleros y enemigos; los proyectiles y LoS evalúan muros, vehículos y colliders del mundo.',
      'Kill-Z y recuperación NaN (py < -36 m): reubica automáticamente al jugador en un punto seguro de Miraflores sin congelar la partida.',
    ],
  },
  {
    category: 'UVs, Texturas y Limpieza Visual',
    status: 'Corregido',
    items: [
      'Proyección UV por cara en unidades métricas reales (applyWorldBoxUVs) sobre fachadas, muros de cobertura e interiores para eliminar estiramiento.',
      'Materiales múltiples en edificios: los techos reciben concreto gris limpio separado de las fachadas con ventanas.',
      'Eliminación de bolardos rosa retro y anillos neón interiores; reemplazo por delineadores viales ámbar/naranja y luminarias cálidas.',
      'UI Suministros [U] independiente del selector de armas, con z-40, foco dedicado, soporte teclado (1–4, U, Esc) y validación de fondos.',
    ],
  },
];

export const PBR_MATERIAL_STANDARDS_2026 = [
  {
    title: 'Texel Density y Escala UV',
    spec: '512 px/m en macro-arquitectura · 1024 px/m en props/armas',
    detail:
      'Uso de proyección Triplanar (WorldAlignedTexture) en pistas, cerros de tierra/roca, ladrillo expuesto y concreto para mantener densidad uniforme sin costuras ni deformación por escala.',
  },
  {
    title: 'Canales PBR (BaseColor / Normal / Roughness / AO)',
    spec: 'Asfalto 0.55–0.85 · Garúa 0.18–0.35 · Concreto 0.78–0.92',
    detail:
      'Normal Maps y Roughness Maps procedurales diferenciados por superficie: brillo especular contenido en garúa nocturna, concreto mate en estaciones y tierra seca en laderas de S.M.P.',
  },
  {
    title: 'Iluminación, Tonemapping y Post Process Volume',
    spec: 'ACES Filmic · EV100 bloqueado por clima · Sin bloom neón excesivo',
    detail:
      'Balance de exposición adaptado a cielo encapotado limeño (Panza de Burro 6500K), temperatura cálida de sodio/LED nocturna y contraste limpio en interiores con Auto-Exposure gradual.',
  },
];

export const CORRECTION_MATRIX_2026 = [
  {
    eje: 'Dirección Visual y Atmósfera',
    antes: 'Estética retro-neón años 80 ("Lima Neon 86"), cielo violeta, sol con franjas synthwave y neón en cada techo.',
    lima2026: 'Lima contemporánea 2026: cielo costero encapotado ("panza de burro") realista, garúa nocturna con sodio/LED sobre asfalto parchado y verano seco frente al Pacífico.',
    sistemaUE5: 'Lumen GI realista + SkyAtmosphere + Roughness Maps en pistas húmedas; sin emisivos neón artificiales en cornisas.',
  },
  {
    eje: 'Transporte Masivo Estructurante',
    antes: 'Solo pistas genéricas en cuadrícula con combis sueltas sin infraestructura de transporte masivo.',
    lima2026: 'Vía Expresa con carril segregado y estaciones del Metropolitano, viaducto elevado de la Línea 1 y accesos subterráneos con desvíos por obras de la Línea 2.',
    sistemaUE5: 'Data Layers dedicados (DL_Metropolitano_BRT, DL_Metro_L1_Viaducto, DL_Metro_L2_Subterraneo) + Splines exclusivos.',
  },
  {
    eje: 'Parque Automotor y Tráfico Mixto',
    antes: 'Sedanes ochenteros, deportivos con luz inferior neón y flujo uniforme sin horarios ni obras.',
    lima2026: 'Mixto 2026: buses articulados del Metropolitano, motos lineales de delivery con caja térmica filtrando entre carriles, cústeres, taxis formales, mototaxis y patrulleros PNP.',
    sistemaUE5: 'ULimaMixedTrafficSubsystem con ciclo de Hora Punta dinámico y evasión física alrededor de conos/barreras de obra.',
  },
  {
    eje: 'Callao y Conectividad Aérea',
    antes: 'Callao genérico distante sin infraestructura logística ni terminal aeroportuario reconocible.',
    lima2026: 'Expansión del Puerto del Callao (grúas pórtico y patio de contenedores) enlazada con el Nuevo Terminal Jorge Chávez y torre de control en el cuadrante noroeste.',
    sistemaUE5: 'Macro-zona Callao Puerto/Aeropuerto (DL_Callao_JorgeChavez) con misiones de aduanas, carga crítica y control de rutas.',
  },
  {
    eje: 'Economía Dual y Realpolitik',
    antes: 'Dinero arcade genérico enfocado solo en asaltos clásicos y talleres neón.',
    lima2026: 'Dualidad efectivo en Soles (sobornos, calle, cupos) vs. Banca Digital / billetera móvil (locales formales), presión de extorsión en Gamarra/Lima Norte y seguridad privada/Serenazgo.',
    sistemaUE5: 'ULimaRealpolitikEconomySubsystem + reputación distrital sin caricaturas.',
  },
  {
    eje: 'Paisaje Urbano y Fricción Vial',
    antes: 'Avenidas limpias homogéneas y cerros tratados como bloques simples.',
    lima2026: 'Contraste marcado: torres corporativas en San Isidro, casonas y galerías en Centro/Gamarra, rejas vecinales con casetas, cables aéreos enredados, rompe-muelles y baches.',
    sistemaUE5: 'ULima2026DistrictDataAsset con densidad de cables, rejas interactivas destructibles y suspensión Chaos ajustada a rompe-muelles.',
  },
];

export const ZONES_AND_ROUTES_2026 = [
  {
    macroZona: '1. Lima Moderna y Financiera',
    distritos: 'Miraflores · San Isidro · Barranco · Malecón',
    pois: 'Parque Kennedy, torres de vidrio financieras, Refugio Malecón, bajada Costa Verde y cafés/comercios formales.',
    rutas: 'Vía Expresa (carril Metropolitano), Av. Javier Prado y circuito de playas Costa Verde.',
    dinamica: 'Vigilancia rápida de Serenazgo, seguridad privada, cámaras municipales y congestión severa en hora punta.',
  },
  {
    macroZona: '2. Lima Centro y Tradicional',
    distritos: 'Cercado de Lima · La Victoria (Gamarra) · Eje Línea 2',
    pois: 'Casonas con balcones de madera, Banco Metropolitano, galerías textiles de Gamarra, Estación Subterránea Línea 2.',
    rutas: 'Av. Grau / Viaducto Metro Línea 1, trinchera con desvíos por obras Línea 2 y puentes hacia el Rímac.',
    dinamica: 'Alta densidad peatonal, comercio ambulatorio, disputa por espacio público y cobro de cupos a galerías.',
  },
  {
    macroZona: '3. Lima Norte, Laderas y Cerros',
    distritos: 'San Martín de Porres · Independencia · Laderas Este',
    pois: 'Plaza Norte / Terminal Terrestre, Av. Perú, Av. Habich, Parque Mayta Cápac, escaleras y viviendas de ladrillo expuesto.',
    rutas: 'Panamericana Norte, Av. Túpac Amaru, Evitamiento y puentes sobre el Río Rímac (puntos de cuello de botella).',
    dinamica: 'Rejas vecinales, mototaxis, bandas de extorsión/transporte y escalada vertical para romper línea de visión.',
  },
  {
    macroZona: '4. Callao Portuario y Nuevo Aeropuerto',
    distritos: 'Puerto del Callao · Eje Gambetta / Faucett',
    pois: 'Patio de contenedores y grúas pórtico portuarias, Nuevo Terminal Aéreo Jorge Chávez con torre de control y almacenes.',
    rutas: 'Corredor portuario-aeroportuario con obras viales, carga pesada y controles PNP / Aduanas.',
    dinamica: 'Contratos logísticos de alto valor, intercepción de convoyes de carga y control de accesos por facciones del puerto.',
  },
];

export const WORLD_PARTITION_STRATEGY = [
  {
    title: '1. Grid & Streaming en World Partition (2026)',
    metric: 'Grid Cell: 128m × 128m · Loading Range: 320m–480m',
    detail:
      'División espacial del mapa Lima-Callao en celdas de 128m. El rango de carga escala con la velocidad vehicular en Costa Verde y Panamericana Norte para evitar popping a alta velocidad.',
  },
  {
    title: '2. Data Layers de Infraestructura 2026 e Interiores',
    metric: 'DL_Metropolitano_BRT · DL_Metro_L1_Viaducto · DL_Metro_L2_Subterraneo · DL_Callao_JorgeChavez',
    detail:
      'Separación limpia entre viaducto elevado Línea 1, estaciones subterráneas Línea 2 con desvíos en superficie, terminal portuario/aeroportuario del Callao e interiores abiertos sin carga.',
  },
  {
    title: '3. HLODs & Culling Costero / Cerros',
    metric: 'HLOD0 Instanced · HLOD1 Merged · HLOD2 Impostors',
    detail:
      'Los acantilados de la Costa Verde y el Océano Pacífico aplican frustum culling direccional; hacia el este, las viviendas autoconstruidas de ladrillo en cerros usan Nanite Instancing.',
  },
  {
    title: '4. Nanite, Lumen y Virtual Shadow Maps (60 FPS)',
    metric: 'Budget GPU: 16.6 ms (TSR 66% → 1440p)',
    detail:
      'Material maestro con Vertex Paint de humedad y desgaste en pistas parchadas. Lumen opera con 2 rebotes limitados para reflejos creíbles de garúa nocturna sin sobrecosto de luces decorativas.',
  },
];

export const ART_AND_SYSTEMS_DATA = {
  weatherStates: [
    {
      name: 'Panza de Burro (Predeterminado)',
      lighting: 'Cielo cubierto 6500K difuso · Niebla exponencial costera densa · Luz gris plana característica de Lima.',
      surfaces: 'Asfalto mate con parches viales y desgaste urbano realista.',
    },
    {
      name: 'Garúa Nocturna Limeña',
      lighting: 'Alumbrado público mixto (sodio cálido en zonas tradicionales y LED blanco en avenidas remodeladas).',
      surfaces: 'Película fina de garúa con charcos de rugosidad variable sobre pistas rotas y adoquines.',
    },
    {
      name: 'Verano Costa Verde',
      lighting: 'Sol rasante sobre el Pacífico · Iluminación directa nítida · Sombras definidas en malecones y acantilados.',
      surfaces: 'Asfalto seco de alta fricción, bruma marina ligera y reflejos naturales en torres corporativas.',
    },
  ],
  districts: [
    {
      name: 'Lima Moderna (Miraflores / San Isidro / Barranco)',
      visuals: 'Torres de vidrio corporativas, malecón arborizado, Vía Expresa con Metropolitano y Costa Verde.',
      gameplay: 'Tráfico denso en hora punta, vigilancia de Serenazgo, cámaras y locales con banca digital.',
    },
    {
      name: 'Lima Centro y Gamarra (Cercado / La Victoria)',
      visuals: 'Casonas coloniales, viaducto Línea 1, obras subterráneas Línea 2 y galerías comerciales saturadas.',
      gameplay: 'Desvíos viales obligatorios, comercio ambulatorio denso, cobro de cupos y cobertura en callejones.',
    },
    {
      name: 'Lima Norte y Cerros (S.M.P. / Independencia)',
      visuals: 'Plaza Norte, Av. Perú/Habich, rejas vecinales, marañas de cables y laderas de ladrillo expuesto.',
      gameplay: 'Mototaxis, transporte informal, escalada en pendientes y rutas de escape sobre el Río Rímac.',
    },
    {
      name: 'Callao Portuario y Nuevo Jorge Chávez',
      visuals: 'Grúas pórtico, patios de contenedores, pista aeroportuaria y torre de control del nuevo terminal.',
      gameplay: 'Contratos logísticos, aduanas, intercepción de carga y rutas pesadas bajo presión policial.',
    },
  ],
  economyAndFactions: [
    {
      title: 'Economía Dual (Soles vs. Banca Digital)',
      detail: 'Efectivo en Soles para sobornos rápidos, pago de cupos y mercado negro; banca digital/billetera móvil para flujos formales en Miraflores y lavado de ingresos.',
    },
    {
      title: 'Infraestructura y Fricción Urbana',
      detail: 'Carriles segregados del Metropolitano, obras viales que desvían el tráfico AI, rejas vecinales destructibles y rompe-muelles agresivos.',
    },
    {
      title: 'Facciones Realpolitik 2026',
      detail: 'Serenazgo municipal y PNP por jurisdicción, redes de extorsión/cupos en zonas comerciales, transportistas de Lima Norte y operadores logísticos del Callao.',
    },
  ],
};
